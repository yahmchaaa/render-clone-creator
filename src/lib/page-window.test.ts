import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { pageWindow } from "./page-window";

describe("bounded peptide pages", () => {
  const catalog = Array.from({ length: 148 }, (_, i) => i);
  it("mounts only 12 of the 148 profiles on the first page", () => {
    const first = pageWindow(catalog, 0);
    assert.equal(first.visible.length, 12);
    assert.equal(first.pages, 13);
  });
  it("makes all 148 profiles reachable once without accumulating earlier cards", () => {
    const pages = Array.from({ length: 13 }, (_, page) => pageWindow(catalog, page).visible);
    assert.equal(pages.every((items) => items.length <= 12), true);
    assert.deepEqual(pages.flat(), catalog);
    assert.deepEqual(pages[12], [144, 145, 146, 147]);
  });
  it("clamps a stale page when filtering reduces the results", () => {
    const filtered = pageWindow(["BPC", "GHK"], 12);
    assert.equal(filtered.page, 0);
    assert.deepEqual(filtered.visible, ["BPC", "GHK"]);
  });
});