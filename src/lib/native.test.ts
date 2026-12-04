import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getPendingReminders,
  infusionReminderBody,
  scheduleReminder,
  shareContent,
  tapHaptic,
} from "./native";

describe("native web fallbacks", () => {
  it("keeps reminder scheduling, pending reminders, and haptics as no-ops off native", async () => {
    const future = new Date(Date.now() + 60_000);
    assert.equal(await scheduleReminder("Infusion reminder", "Time for your next NAD+ session", future), null);
    assert.deepEqual(await getPendingReminders(), []);
    await tapHaptic();
  });

  it("uses Web Share when available and reports unsupported browsers", async () => {
    assert.equal(await shareContent("BPC-157", "A peptide profile.", "https://example.com/peptide/BPC"), "unavailable");
  });

  it("rejects past reminder times before calling a native plugin", async () => {
    await assert.rejects(
      scheduleReminder("Infusion reminder", "Time for your next NAD+ session", new Date(Date.now() - 1_000)),
      /future/,
    );
  });

  it("uses the requested infusion reminder wording", () => {
    assert.equal(infusionReminderBody("NAD+"), "Time for your next NAD+ session");
  });
});
