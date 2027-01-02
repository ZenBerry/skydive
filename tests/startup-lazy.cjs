
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("lazy command labels match their implementations", () => {
  const start = html.indexOf("const LAZY_STATIC_COMMANDS = new Map(");
  const end = html.indexOf("let externalLinkCardPointer", start);
  assert.ok(start >= 0 && end > start);
  const definitions = vm.runInNewContext(html.slice(start, end) + "\nLAZY_STATIC_COMMANDS");
  for (const id of ["stw", "count", "clicker", "timer", "file", "theme", "rec", "chord",
    "delorean", "days", "business-days", "flashcard", "today", "space"]) {
    const listed = definitions.get(id);
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, "commands", id + ".js"), "utf8"),
      { window, console, Date, Math, URL });
    const actual = window.SkydiveCommands[0];
    assert.ok(listed && actual, id);
    for (const key of ["id", "title", "description"]) assert.equal(listed[key], actual[key], id + " " + key);
    assert.deepEqual(Array.from(listed.aliases || []), Array.from(actual.aliases || []), id + " aliases");
    assert.equal(Boolean(listed.acceptsArgs), Boolean(actual.acceptsArgs), id + " arguments");
    if (actual.isAvailable) {
      for (const context of [{}, { currentUser: {}, canCreateChildSpace: true }]) {
        assert.equal(listed.isAvailable(context), actual.isAvailable(context), id + " availability");
      }
    }
  }
});

test("font resources are cached without requesting storage permission", async () => {
  const source = fs.readFileSync(path.join(root, "assets/skydive-fonts.js"), "utf8");
  const saved = new Map(), requests = [], window = {};
  const css = "@font-face{font-weight:400;src:url(https://fonts.gstatic.com/s/roboto/v1/latin.woff2);unicode-range:U+0000-00FF;}" +
    "@font-face{font-weight:700;src:url(https://fonts.gstatic.com/s/roboto/v1/latin.woff2);unicode-range:U+0000-00FF;}";
  const caches = { open: async () => ({
    match: async (url) => saved.get(url)?.clone(),
    put: async (url, response) => { saved.set(url, response); }
  }) };
  class FontFace {
    constructor(family, bytes, descriptors) { Object.assign(this, { family, bytes, descriptors }); }
    async load() { return this; }
  }
  const fetch = async (url) => {
    requests.push(url);
    return new Response(url.includes("fonts.googleapis.com") ? css : new Uint8Array([1, 2, 3]));
  };
  vm.runInNewContext(source, { window, caches, fetch, FontFace, Map });
  const first = await window.SkydiveFonts.load();
  assert.equal(first.length, 3);
  assert.equal(requests.length, 3); // Myriad, stylesheet, one shared Roboto file.
  await window.SkydiveFonts.load();
  assert.equal(requests.length, 3);
});
