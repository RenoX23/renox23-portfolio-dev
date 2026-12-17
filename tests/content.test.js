import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const model = JSON.parse(
  readFileSync(new URL("../src/content.json", import.meta.url)),
);

test("six unique, shareable AI case studies include architecture, qualified results and evidence", () => {
  assert.equal(model.features.length, 6);
  assert.equal(new Set(model.features.map((project) => project.id)).size, 6);
  for (const project of model.features) {
    assert.match(project.id, /^[a-z]+$/);
    assert.ok(
      project.flow.length >= 3 && project.notes.length && project.stack.length,
    );
    assert.ok(project.values.length >= 2 && project.scope && project.caveat);
    assert.ok(
      project.links.some(
        ([label, url]) =>
          label === "Evaluation evidence" &&
          url.startsWith("https://github.com/"),
      ),
    );
    assert.ok(
      project.links.some(([, url]) =>
        new URL(url).hostname.endsWith(".vercel.app"),
      ),
    );
    if (project.image)
      assert.ok(
        existsSync(new URL("../assets/" + project.image, import.meta.url)),
      );
    assert.ok(
      !model.chapters["Project archive"].some(
        (entry) => entry.name === project.name,
      ),
    );
  }
});

test("research status and public verification links stay distinct", () => {
  const research = model.chapters.Research;
  assert.ok(research.some((r) => r.status === "Published"));
  assert.ok(research.some((r) => r.status === "Publication pending"));
  for (const items of Object.values(model.chapters)) {
    assert.equal(new Set(items.map((item) => item.name)).size, items.length);
    for (const item of items) {
      assert.ok(item.detail);
      for (const [, url] of item.links)
        assert.equal(new URL(url).protocol, "https:");
    }
  }
});
