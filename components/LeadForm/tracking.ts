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
