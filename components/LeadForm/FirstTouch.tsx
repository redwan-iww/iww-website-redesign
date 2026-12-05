"use client";

import { useEffect } from "react";
import { captureFirstTouch } from "./tracking";

/**
 * Part of the lead form (step 7.15): remembers the page a visitor landed on, its referrer
 * and UTM tags, so the form can send them later from another page. Renders nothing.
 */
export function FirstTouch() {
  useEffect(() => {
    captureFirstTouch();
  }, []);
  return null;
}
