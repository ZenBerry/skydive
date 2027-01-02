// Font storage is best-effort: the browser may evict site data. No permission prompts.
(function () {
  const CACHE_NAME = "skydive-fonts-v1";
  const MYRIAD = "https://res.cloudinary.com/zenberry/raw/upload/v1752586755/fonts/myriadpro_light.woff2";
  const ROBOTO_CSS = "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap";
  const bytes = new Map();
  let cachePromise;

  function getCache() {
    if (!cachePromise) {
      cachePromise = typeof caches === "undefined"
        ? Promise.resolve(null)
        : caches.open(CACHE_NAME).catch(() => null);
    }
    return cachePromise;
  }

  async function getResource(url) {
    const cache = await getCache();
    if (cache) {
      try {
        const saved = await cache.match(url);
        if (saved) return saved;
      } catch (error) { /* Fall back to the browser HTTP cache. */ }
    }
    const response = await fetch(url, { mode: "cors", credentials: "omit" });
    if (!response.ok) throw new Error("Font request failed.");
    if (cache) {
      try { await cache.put(url, response.clone()); } catch (error) { /* Storage may be full. */ }
    }
    return response;
  }

  function getFontBytes(url) {
    if (!bytes.has(url)) {
      bytes.set(url, getResource(url).then((response) => response.arrayBuffer()));
    }
    return bytes.get(url);
  }

  async function loadFace(family, url, descriptors) {
    const face = new FontFace(family, await getFontBytes(url), descriptors);
    return face.load();
  }

  async function loadRoboto() {
    const css = await (await getResource(ROBOTO_CSS)).text();
    const blocks = css.match(/@font-face\s*\{[^}]+\}/g) || [];
    const faces = blocks.map((block) => {
      const url = /url\(["']?(https:\/\/fonts\.gstatic\.com\/s\/roboto\/[^)"']+)["']?\)/.exec(block);
      const weight = /font-weight:\s*([\d ]+);/.exec(block);
      const range = /unicode-range:\s*([^;]+);/.exec(block);
      if (!url || !weight) return null;
      const descriptors = { style: "normal", weight: weight[1].trim(), display: "swap" };
      if (range) descriptors.unicodeRange = range[1].trim();
      return loadFace("Roboto", url[1], descriptors);
    }).filter(Boolean);
    return (await Promise.allSettled(faces))
      .filter((result) => result.status === "fulfilled")
      .map((result) => result.value);
  }

  window.SkydiveFonts = {
    async load() {
      const results = await Promise.allSettled([
        loadFace("Myriad Pro", MYRIAD, { style: "normal", weight: "400", display: "swap" }),
        loadRoboto()
      ]);
      return results.flatMap((result) => result.status === "fulfilled" ? [result.value].flat() : []);
    }
  };
})();
