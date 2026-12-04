import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Share } from "@capacitor/share";

export interface PendingReminder {
  id: number;
  title: string;
  body: string;
  date: Date | null;
}

export type ShareResult = "shared" | "cancelled" | "unavailable";

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}

export function infusionReminderBody(dripName: string): string {
  return `Time for your next ${dripName} session`;
}

/** Schedule an on-device notification. Web is intentionally a no-op. */
export async function scheduleReminder(
  title: string,
  body: string,
  date: Date,
): Promise<number | null> {
  if (Number.isNaN(date.getTime())) throw new Error("Choose a valid reminder date and time.");
  if (date.getTime() <= Date.now()) throw new Error("Choose a reminder time in the future.");
  if (!isNativeApp()) return null;

  let permission = await LocalNotifications.checkPermissions();
  if (permission.display === "prompt" || permission.display === "prompt-with-rationale") {
    permission = await LocalNotifications.requestPermissions();
  }
  if (permission.display !== "granted") {
    throw new Error("Notification permission is off. Allow notifications in iPhone Settings, then try again.");
  }

  const pending = await LocalNotifications.getPending();
  const usedIds = new Set(pending.notifications.map((notification) => notification.id));
  let id = Date.now() % 2_000_000_000;
  while (usedIds.has(id)) id = (id % 2_000_000_000) + 1;

  const result = await LocalNotifications.schedule({
    notifications: [
      {
        id,
        title,
        body,
        schedule: { at: date, allowWhileIdle: true },
        extra: { kind: "neoviv-infusion-reminder" },
      },
    ],
  });
  return result.notifications[0]?.id ?? id;
}

export async function getPendingReminders(): Promise<PendingReminder[]> {
  if (!isNativeApp()) return [];
  const result = await LocalNotifications.getPending();
  return result.notifications
    .map((notification) => ({
      id: notification.id,
      title: notification.title,
      body: notification.body,
      date: notification.schedule?.at ?? null,
    }))
    .sort((a, b) => (a.date?.getTime() ?? Infinity) - (b.date?.getTime() ?? Infinity));
}

export async function cancelReminder(id: number): Promise<void> {
  if (!isNativeApp()) return;
  await LocalNotifications.cancel({ notifications: [{ id }] });
}

/** Use the native share sheet in the shell and Web Share in supported browsers. */
export async function shareContent(title: string, text: string, url: string): Promise<ShareResult> {
  try {
    if (isNativeApp()) {
      await Share.share({ title, text, url });
      return "shared";
    }
    if (typeof navigator === "undefined" || typeof navigator.share !== "function") {
      return "unavailable";
    }
    await navigator.share({ title, text, url });
    return "shared";
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    if (error instanceof Error && error.name === "AbortError") return "cancelled";
    throw error;
  }
}

/** Light impact for frequent, small interactions. Unsupported platforms do nothing. */
export async function tapHaptic(): Promise<void> {
  if (!isNativeApp()) return;
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Haptics are optional feedback and must never block the interaction.
  }
}
