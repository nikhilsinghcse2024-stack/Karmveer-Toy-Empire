export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "wishlist_toggle"
  | "wishlist_send"
  | "enquiry_submit"
  | "game_start"
  | "game_complete"
  | "gift_finder_generate"
  | "category_select";

interface TrackedEvent {
  name: AnalyticsEventName;
  payload?: Record<string, string | number | boolean>;
  timestamp: number;
}

declare global {
  interface Window {
    __kteEvents?: TrackedEvent[];
  }
}

/**
 * Lightweight, privacy-safe event tracker.
 * Stores non-PII interaction counts locally in memory; no child data or third-party trackers.
 */
export function trackEvent(
  name: AnalyticsEventName,
  payload?: Record<string, string | number | boolean>
): void {
  try {
    const entry: TrackedEvent = {
      name,
      payload,
      timestamp: Date.now(),
    };
    if (typeof window !== "undefined") {
      if (!Array.isArray(window.__kteEvents)) {
        window.__kteEvents = [];
      }
      window.__kteEvents.push(entry);
      if (window.__kteEvents.length > 100) {
        window.__kteEvents.shift();
      }
      window.dispatchEvent(new CustomEvent("kte:track", { detail: entry }));
    }
  } catch {
    // Never let analytics throw in restricted browsers
  }
}
