// Browser-local analysis for a single, low-to-high six-string guitar strum.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SkydiveChordAnalysis = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const MAX_SECONDS = 30;
  const SIZE = 1024;
  const HOP = 128;

  function downsample(samples, rate) {
    const stride = Math.max(1, Math.floor(rate / 12000));
    const data = new Float32Array(Math.floor(samples.length / stride));
    for (let i = 0; i < data.length; i++) {
      let sum = 0;
      for (let j = 0; j < stride; j++) sum += samples[i * stride + j];
      data[i] = sum / stride;
    }
    return { data, rate: rate / stride };
  }

  // A small radix-2 FFT, used only to find new attacks, not to name notes.
  function spectrum(data, centre) {
    const re = new Float64Array(SIZE);
    const im = new Float64Array(SIZE);
    for (let i = 0; i < SIZE; i++) {
      const sample = data[centre + i - SIZE / 2] || 0;
      re[i] = sample * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / (SIZE - 1)));
    }
    for (let i = 1, j = 0; i < SIZE; i++) {
      let bit = SIZE >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        const tmp = re[i]; re[i] = re[j]; re[j] = tmp;
      }
    }
    for (let len = 2; len <= SIZE; len *= 2) {
      for (let j = 0; j < len / 2; j++) {
        const angle = -2 * Math.PI * j / len;
        const wr = Math.cos(angle), wi = Math.sin(angle);
        for (let i = j; i < SIZE; i += len) {
          const k = i + len / 2;
          const tr = wr * re[k] - wi * im[k], ti = wr * im[k] + wi * re[k];
          re[k] = re[i] - tr; im[k] = im[i] - ti;
          re[i] += tr; im[i] += ti;
        }
      }
    }
    const bins = new Float64Array(SIZE / 2);
    for (let i = 2; i < bins.length; i++) {
      bins[i] = Math.log1p(80 * Math.hypot(re[i], im[i]) / SIZE);
    }
    return bins;
  }

  function findAttacks(data, rate, fast = false) {
    const flux = [], spectra = [], smooth = [];
    for (let centre = 0; centre < data.length; centre += HOP) {
      spectra.push(spectrum(data, centre));
      if (spectra.length > 5) spectra.shift();
      const current = new Float64Array(SIZE / 2);
      for (const frame of spectra) {
        for (let k = 2; k < current.length; k++) current[k] += frame[k] / spectra.length;
      }
      const previous = smooth.length === 5 ? smooth.shift() : null;
      let rise = 0;
      if (previous) {
        for (let k = 2; k < Math.min(300, current.length); k++) rise += Math.max(0, current[k] - previous[k]);
      }
      smooth.push(current);
      flux.push(rise);
    }
    const peak = flux.reduce((max, value) => Math.max(max, value), 0);
    if (peak < 0.025) return [];
    const radius = Math.max(3, Math.round((fast ? 0.06 : 0.12) * rate / HOP));
    const candidates = [];
    for (let i = 0; i < flux.length; i++) {
      if (flux[i] < peak * 0.06) continue;
      const neighbourhood = flux.slice(Math.max(0, i - radius), i + radius + 1);
      if (flux[i] === Math.max(...neighbourhood)) candidates.push({ index: i, strength: flux[i] });
    }
    const spacing = Math.round((fast ? 0.09 : 0.22) * rate / HOP);
    const chosen = [];
    for (const candidate of candidates.sort((a, b) => b.strength - a.strength)) {
      if (chosen.every((other) => Math.abs(other.index - candidate.index) >= spacing)) chosen.push(candidate);
    }
    return chosen.sort((a, b) => a.index - b.index)
      .map((entry) => Math.max(0, entry.index * HOP / rate - 0.045));
  }

  function toneMagnitude(data, rate, start, length, frequency) {
    const omega = 2 * Math.PI * frequency / rate;
    const co = Math.cos(omega), si = Math.sin(omega);
    let x = 1, y = 0, real = 0, imaginary = 0;
    for (let i = 0; i < length; i++) {
      const weight = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (length - 1));
      const v = (data[start + i] || 0) * weight;
      real += v * x; imaginary += v * y;
      const next = x * co - y * si;
      y = x * si + y * co; x = next;
    }
    return Math.hypot(real, imaginary) / length;
  }

  // Compare before and after each attack so ringing earlier strings do not
  // masquerade as the next note (especially when the next string is muted).
  function newPitch(data, rate, time, open, short = false, span = 1) {
    const length = Math.round(rate * Math.min(short ? 0.065 : 0.11, span * (short ? 0.4 : 0.7)));
    const post = Math.round((time + Math.min(short ? 0.018 : 0.045, span * (short ? 0.15 : 0.25))) * rate);
    const pre = Math.round((time - 0.008) * rate) - length;
    const pitches = [];
    for (let midi = open; midi <= open + 24; midi++) {
      let best = 0;
      let bestOdd = 0;
      for (const detune of [-0.2, 0, 0.2]) {
        const frequency = 440 * Math.pow(2, (midi + detune - 69) / 12);
        let score = 0;
        let odd = 0;
        for (let h = 1; h <= 6; h++) {
          if (frequency * h >= rate / 2) continue;
          const after = toneMagnitude(data, rate, post, length, frequency * h);
          const before = pre < 0 ? 0 : toneMagnitude(data, rate, pre, length, frequency * h);
          const part = Math.pow(Math.max(0, after - before), 2) * (h === 1 ? 2 : 1) / Math.pow(h, 0.35);
          score += part;
          if (h % 2) odd += part;
        }
        if (score > best) { best = score; bestOdd = odd; }
      }
      pitches.push({ midi, score: best, odd: bestOdd });
    }
    const best = pitches.reduce((a, b) => b.score > a.score ? b : a);
    // Prefer a lower octave only when its odd harmonics add evidence.
    const lower = pitches.find((pitch) => pitch.midi === best.midi - 12);
    return lower && lower.score >= best.score * 0.4 && lower.odd >= best.score * 0.03 ? lower : best;
  }

  function analyze(samples, sampleRate, openMidi) {
    if (!samples || !Number.isFinite(sampleRate) || sampleRate < 8000 || samples.length / sampleRate > MAX_SECONDS) {
      throw new Error("Use a single chord recording up to 30 seconds long.");
    }
    if (!Array.isArray(openMidi) || openMidi.length !== 6 || !openMidi.every(Number.isFinite)) {
      throw new Error("Check the six string tunings first.");
    }
    const signal = downsample(samples, sampleRate);
    function phrases(attacks) {
      const groups = [];
      for (const time of attacks) {
        const group = groups[groups.length - 1];
        if (!group || time - group[group.length - 1] > 1.25) groups.push([time]);
        else group.push(time);
      }
      return groups.filter((group) => group.length === 6);
    }
    let candidates = phrases(findAttacks(signal.data, signal.rate));
    if (!candidates.length) candidates = phrases(findAttacks(signal.data, signal.rate, true));
    if (candidates.length !== 1) {
      throw new Error("Could not isolate six plucks. Play all six strings separately, low to high, including muted strings.");
    }
    return candidates[0].map((time, index) => {
      const span = index < 5 ? candidates[0][index + 1] - time : time - candidates[0][index - 1];
      const pitch = newPitch(signal.data, signal.rate, time, openMidi[index], false, span);
      const attack = newPitch(signal.data, signal.rate, time, openMidi[index], true, span);
      // Muted strikes lose their tonal energy much faster than ringing strings.
      if (pitch.score < attack.score * 0.28 || pitch.score < 1e-12) {
        if (span < 0.13) throw new Error("Play the strings a little farther apart to distinguish muted strikes.");
        return "x";
      }
      return String(pitch.midi - openMidi[index]);
    }).join(" ");
  }

  return { analyze };
});
