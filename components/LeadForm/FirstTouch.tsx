"use client";

import { useEffect } from "react";
import { captureFirstTouch, noteBookIntent } from "./tracking";

/**
 * Part of the lead form (step 7.15): remembers the page a visitor landed on, its referrer
 * and UTM tags, so the form can send them later from another page. Also notes a click on a
 * link to the Health Check page, so its form can be ready to type in (user decision
 * 2026-12-12). Renders nothing.
 */
export function FirstTouch() {
  useEffect(() => {
    captureFirstTouch();
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (link instanceof HTMLAnchorElement) noteBookIntent(link);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
