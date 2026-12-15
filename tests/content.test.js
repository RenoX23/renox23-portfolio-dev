import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const model = JSON.parse(
  readFileSync(new URL("../src/content.json", import.meta.url)),
);
test("featured case studies include real media, evaluation and both destinations", () => {
  for (const p of model.features) {
    assert.ok(existsSync(new URL("../assets/" + p.image, import.meta.url)));
    assert.ok(p.notes.length);
    assert.ok(p.links.some(([, url]) => url.startsWith("https://github.com/")));
    assert.ok(
      p.links.some(([, url]) => new URL(url).hostname.endsWith(".vercel.app")),
    );
  }
});
test("collection entries have distinct titles and publishable source URLs", () => {
  for (const items of Object.values(model.chapters)) {
    assert.equal(new Set(items.map((i) => i.name)).size, items.length);
    for (const item of items) {
      assert.ok(item.detail);
      for (const [, url] of item.links)
        assert.equal(new URL(url).protocol, "https:");
    }
  }
});
