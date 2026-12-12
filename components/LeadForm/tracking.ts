/**
 * Lead tracking (step 7.15): where a lead came from, sent with every form submission.
 * The first page of a visit (with its referrer and UTM tags) is kept in sessionStorage,
 * so a visitor who lands on /extensions/?utm_source=… and books on /contact/ keeps the source.
 * Client only; no cookies, nothing leaves the browser until the form is submitted.
 */

const KEY = "iww-first-touch";
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

type FirstTouch = { landing_page: string; referrer: string } & Partial<Record<(typeof UTM_KEYS)[number], string>>;

export type LeadTracking = FirstTouch & {
  form_name: string;
  page_url: string;
};

/**
 * "Book intent": the visitor clicked a link to the Health Check page on this site, so that
 * page's form may put the cursor in its first field (user decision 2026-12-12). Kept for a
 * few seconds only, so a later visit to the page (back button, a bookmark) doesn't focus.
 */
const BOOK_KEY = "iww-book-intent";
const BOOK_PATH = "/health-check/";
const BOOK_TTL_MS = 15_000;

export function noteBookIntent(link: HTMLAnchorElement) {
  try {
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin && url.pathname === BOOK_PATH) {
      sessionStorage.setItem(BOOK_KEY, String(Date.now()));
    }
  } catch {
    // Storage blocked or odd href: no focus, nothing else changes.
  }
}

/** True once if the visitor just clicked a Book link; clears the note either way. */
export function takeBookIntent(): boolean {
  try {
    const at = Number(sessionStorage.getItem(BOOK_KEY));
    sessionStorage.removeItem(BOOK_KEY);
    return at > 0 && Date.now() - at < BOOK_TTL_MS;
  } catch {
    return false;
  }
}

/** Save the visit's first page, referrer and UTM tags (once per browser tab session). */
export function captureFirstTouch() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const touch: FirstTouch = { landing_page: window.location.href, referrer: document.referrer };
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) touch[k] = v.slice(0, 200);
    }
    sessionStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // Storage blocked (private mode): getTracking falls back to the current page.
  }
}

export function getTracking(formName: string): LeadTracking {
  let touch: Partial<FirstTouch> = {};
  try {
    touch = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    touch = {};
  }
  const params = new URLSearchParams(window.location.search);
  const utms = Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k) ?? touch[k]]).filter(([, v]) => v));
  return {
    form_name: formName,
    page_url: window.location.href,
    landing_page: touch.landing_page ?? window.location.href,
    referrer: touch.referrer ?? document.referrer,
    ...utms,
  };
}
