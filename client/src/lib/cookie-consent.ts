export type CookieConsentChoice = "accepted" | "rejected";

const CONSENT_COOKIE = "buildmoat_analytics_consent";
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
const OPEN_SETTINGS_EVENT = "buildmoat:open-cookie-settings";

export function getCookieConsent(): CookieConsentChoice | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=(accepted|rejected)(?:;|$)`),
  );
  return match?.[1] === "accepted" || match?.[1] === "rejected"
    ? match[1]
    : null;
}

export function saveCookieConsent(choice: CookieConsentChoice): void {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
}

export function openCookieSettings(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
  }
}

export function subscribeToCookieSettings(callback: () => void): () => void {
  window.addEventListener(OPEN_SETTINGS_EVENT, callback);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, callback);
}
