import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { DROPPY_DURATION, droppyCueAt } from "./droppy-timeline";

describe("recorded Droppy timing", () => {
  it("switches to IV at the supplied 5.130 second boundary", () => {
    assert.equal(droppyCueAt(5.129)?.scene, "hello");
    assert.equal(droppyCueAt(5.13)?.scene, "drip");
  });
  it("switches to peptides at 18.107 seconds", () => {
    assert.equal(droppyCueAt(18.106)?.scene, "drip");
    assert.equal(droppyCueAt(18.107)?.scene, "peptide");
  });
  it("switches to the provider at 30.083 seconds", () => {
    assert.equal(droppyCueAt(30.082)?.scene, "peptide");
    assert.equal(droppyCueAt(30.083)?.scene, "provider");
  });
  it("switches to the finale at 35.333 seconds and keeps it after playback", () => {
    assert.equal(droppyCueAt(35.332)?.scene, "provider");
    assert.equal(droppyCueAt(35.333)?.scene, "cta");
    assert.equal(droppyCueAt(DROPPY_DURATION)?.scene, "cta");
  });
  it("uses the later caption during the supplied opening overlap", () => {
    assert.equal(droppyCueAt(2.165)?.start, 0.1);
    assert.equal(droppyCueAt(2.166)?.start, 2.166);
  });
});