// Numerical test signals only; no audio files or browser dependencies.
const test = require("node:test");
const assert = require("node:assert/strict");
const { analyze } = require("../assets/chord-analysis.js");
const standard = [40, 45, 50, 55, 59, 64];

function fixture(frets, { rate = 44100, tuning = standard, spacing = 0.3, fundamental = 1, levels = [1, 1, 1, 1, 1, 1] } = {}) {
  const samples = new Float32Array(Math.ceil((0.3 + 6 * spacing + 1.5) * rate));
  let seed = 327;
  function noise() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  frets.forEach((fret, index) => {
    const start = Math.floor((0.2 + index * spacing) * rate);
    const frequency = 440 * Math.pow(2, (tuning[index] + Number(fret === "x" ? 0 : fret) - 69) / 12);
    for (let j = 0; j < Math.floor(1.4 * rate); j++) {
      const t = j / rate;
      const sample = fret === "x"
        ? noise() * Math.exp(-t * 48) * 0.35
        : (fundamental * Math.sin(2 * Math.PI * frequency * t) +
          0.32 * Math.sin(4 * Math.PI * frequency * t) +
          0.12 * Math.sin(6 * Math.PI * frequency * t)) *
          Math.min(1, t / 0.004) * Math.exp(-t * 5) * 0.4;
      samples[start + j] += sample * levels[index];
    }
  });
  return samples;
}

test("open and fretted strings, including ringing and muted strikes", () => {
  for (const frets of [[0, 0, 0, 0, 0, 0], [1, 3, 5, 0, "x", 2], ["x", 2, 2, 1, 0, 0], [3, "x", 0, 2, 3, "x"]]) {
    assert.equal(analyze(fixture(frets), 44100, standard), frets.join(" "));
  }
});

test("works with alternate tuning, 48 kHz and a strong second harmonic", () => {
  const tuning = [38, 45, 50, 55, 59, 64];
  const frets = [0, 2, 4, 0, "x", 3];
  assert.equal(analyze(fixture(frets, { rate: 48000, tuning, fundamental: 0.2 }), 48000, tuning), frets.join(" "));
});

test("muted strikes are not mistaken for previous ringing notes", () => {
  const frets = [0, "x", "x", 2, "x", 0];
  assert.equal(analyze(fixture(frets, { spacing: 0.22 }), 44100, standard), frets.join(" "));
});

test("rejects silence, incomplete clips and invalid tuning", () => {
  assert.throws(() => analyze(new Float32Array(44100), 44100, standard), /six plucks/);
  assert.throws(() => analyze(fixture([0, 1, 2]), 44100, standard), /plucks/);
  assert.throws(() => analyze(fixture([0, 0, 0, 0, 0, 0]), 44100, [40]), /tunings/);
  assert.throws(() => analyze(new Float32Array(31 * 8000), 8000, standard), /30 seconds/);
});

test("an isolated end click does not create a seventh string", () => {
  const samples = fixture([0, 0, 0, 0, 0, 0]);
  samples[Math.floor(samples.length * 0.96)] = 0.9;
  assert.equal(analyze(samples, 44100, standard), "0 0 0 0 0 0");
});

test("higher fret positions", () => {
  for (const frets of [[12, 12, 12, 12, 12, 12], [0, 2, 12, 13, 12, 12], [7, 9, 14, 12, 15, 12]]) {
    assert.equal(analyze(fixture(frets), 44100, standard), frets.join(" "));
  }
});

test("quicker, uneven plucks retain their frets", () => {
  const frets = [0, 2, 4, 1, 0, 0];
  for (const spacing of [0.12, 0.15, 0.22, 0.5]) {
    const samples = fixture(frets, { spacing, levels: [1, 1, 1, 0.4, 0.12, 0.12] });
    assert.equal(analyze(samples, 44100, standard), frets.join(" "));
  }
});
