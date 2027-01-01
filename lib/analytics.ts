export type AnalyticsEventParams = Record<string, string | number | boolean>;

type GtagCommand = (
  command: "event" | "config" | "js" | "set",
  target: string | Date,
  params?: AnalyticsEventParams
) => void;

type FbqCommand = (
  command: "track" | "trackCustom" | "init",
  eventName: string,
  params?: AnalyticsEventParams
) => void;

declare global {
  interface Window {
    gtag?: GtagCommand;
    fbq?: FbqCommand;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: string,
  params?: AnalyticsEventParams
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, params);
  }
}
