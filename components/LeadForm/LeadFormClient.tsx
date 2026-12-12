"use client";

import { type FormEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import type { LeadFormContent } from "@/sanity/types";
import { BookingCalendar } from "./BookingCalendar";
import { type LeadTracking, captureFirstTouch, getTracking, takeBookIntent } from "./tracking";
import s from "./LeadForm.module.css";

type Props = {
  id: string;
  content: LeadFormContent;
  title: string;
  step1Note?: string;
  /** Preset "What do you need?" answer; the field then shows its label above it. */
  need?: string;
  /** Step 1 uses the denser card (same as step 2), with a 24px title. */
  compact?: boolean;
  /** Which form a lead came from (hidden field), e.g. "homepage", "pillar-customize-develop". */
  formName: string;
  successFallback: string;
  /** Put the cursor in the first field on arrival from one of our Book links (desktop only). */
  focusOnArrival?: boolean;
};

/** Cursor in the first field (no scroll) and a short amber ring on the card. */
function readyToType(id: string, fallback: HTMLElement | null) {
  const card = document.getElementById(id);
  (document.getElementById(`${id}-name`) ?? fallback)?.focus({ preventScroll: true });
  if (!card) return;
  card.classList.remove(s.glow);
  void card.offsetWidth; // restart the ring on a second click
  card.classList.add(s.glow);
}

/** Everything a submission sends (step 7.16 posts this to Zoho). */
export type LeadPayload = Values & LeadTracking;

const HONEYPOT = "website";

type Values = {
  name: string;
  email: string;
  need: string;
  company: string;
  zoho: string;
  teamSize: string;
  timeline: string;
  budget: string;
  message: string;
};
type FieldName = keyof Values;

// "?need=partner" in the page URL presets "What do you need?" (read on the client only).
const noSubscribe = () => () => {};
const readNeedParam = () => new URLSearchParams(window.location.search).get("need") ?? "";
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: "", email: "", need: "", company: "", zoho: "", teamSize: "", timeline: "", budget: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Interactive 2-step lead form. The card swaps its contents in place:
 * step 1 (name, email, need) → step 2 / D1 (company, Zoho use, team size, timeline,
 * budget, message) → success / D2 (thank you + booking). "Back" keeps the values.
 * Front end only: nothing is sent until phase 7.
 */
export function LeadFormClient({ id, content: c, title, step1Note, need, compact, formName, successFallback, focusOnArrival }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [chosen, setValues] = useState<Values>({ ...EMPTY, need: need ?? "" });
  const needParam = useSyncExternalStore(noSubscribe, readNeedParam, () => "");
  const urlNeed = c.needPresets[needParam];
  // A preset from the URL fills the field until the visitor picks something else.
  const values: Values = { ...chosen, need: chosen.need || urlNeed || "" };
  const [errors, setErrors] = useState<Errors>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  // The finished submission (step 7.16 sends it; nothing is sent yet).
  const leadRef = useRef<LeadPayload | null>(null);

  // Remember where this visit started, in case this is the landing page.
  useEffect(() => {
    captureFirstTouch();
  }, []);

  // Links to this form ("Book a Free Health Check →", href "#<id>"): put the cursor in the
  // first field and glow the card. Scroll only when the first field isn't on screen; on desktop
  // the card sits beside the link, and a small jump up felt broken (user feedback 2026-12-12).
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link || link.getAttribute("href") !== `#${id}`) return;
      const card = document.getElementById(id);
      if (!card) return;
      event.preventDefault();

      const field = document.getElementById(`${id}-name`) ?? card;
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const box = field.getBoundingClientRect();
      if (box.top < top || box.bottom > window.innerHeight) {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        card.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
      }
      readyToType(id, headingRef.current);
    }
    // Capture phase: runs before next/link's own click handler (e.g. the header's "Book" button
    // on the Health Check page), which would otherwise scroll to the hash itself; next/link
    // leaves a click alone once it has been prevented.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [id]);

  // Arriving from one of our "Book a Free Health Check" links (user decision 2026-12-12):
  // on desktop with a mouse, the form beside the H1 is ready to type in. Not on phones (the
  // keyboard would cover the page) and not for visitors from search or ads.
  useEffect(() => {
    if (!focusOnArrival || !takeBookIntent()) return;
    if (!window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return;
    readyToType(id, headingRef.current);
  }, [focusOnArrival, id]);
  const shownStep = useRef(step);

  // When the card swaps to another step, move focus to its heading (screen readers announce it).
  // Compares with the step last shown, not "first render", so React's development double run
  // of effects doesn't steal focus on page load.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  const set = (field: FieldName) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  function validate(fields: FieldName[]): Errors {
    const e: Errors = {};
    for (const f of fields) {
      const v = values[f].trim();
      if (f === "email") {
        if (!EMAIL.test(v)) e.email = c.errors.email;
      } else if (!v) {
        e[f] = c.errors[f as keyof LeadFormContent["errors"]];
      }
    }
    return e;
  }

  function submit(event: FormEvent<HTMLFormElement>, fields: FieldName[], next: 2 | 3) {
    event.preventDefault();
    const e = validate(fields);
    setErrors(e);
    const firstInvalid = fields.find((f) => e[f]);
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    if (next === 3) {
      // Honeypot: people never see this field; bots fill it in. Show success, keep nothing.
      const trap = event.currentTarget.elements.namedItem(HONEYPOT) as HTMLInputElement | null;
      if (trap?.value) {
        leadRef.current = null;
      } else {
        // Contact opened from a partner link counts as the Partners form (08-partners notes).
        const name = needParam === "partner" ? "partners" : formName;
        leadRef.current = { ...values, ...getTracking(name) };
        // Until the Zoho route exists (7.16), show the payload in the dev console for checking.
        if (process.env.NODE_ENV === "development") console.info("[lead]", JSON.stringify(leadRef.current));
      }
    }
    setStep(next);
  }

  const stepLabel = (n: number) => c.stepLabel.replace("{n}", String(n));

  // Field helpers -------------------------------------------------------------
  const errorId = (f: FieldName) => `${id}-${f}-error`;
  // Required for the visitor (step 1 + step 2); budget and message are optional.
  const REQUIRED: FieldName[] = ["name", "email", "need", "company", "teamSize", "timeline"];
  const fieldProps = (f: FieldName) => ({
    id: `${id}-${f}`,
    name: f,
    value: values[f],
    required: REQUIRED.includes(f) || undefined,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? errorId(f) : undefined,
  });
  const errorText = (f: FieldName) =>
    errors[f] ? (
      <p id={errorId(f)} className={s.error} role="alert">
        {errors[f]}
      </p>
    ) : null;

  const textField = (f: FieldName, label: string, type = "text", autoComplete?: string) => (
    <div className={s.field}>
      <label htmlFor={`${id}-${f}`} className={s.label}>
        {label}
      </label>
      <input
        {...fieldProps(f)}
        type={type}
        autoComplete={autoComplete}
        inputMode={type === "email" ? "email" : undefined}
        className={s.input}
        onChange={(e) => set(f)(e.target.value)}
      />
      {errorText(f)}
    </div>
  );

  const selectField = (f: FieldName, label: string, options: string[]) => (
    <div className={s.field}>
      <label htmlFor={`${id}-${f}`} className={s.label}>
        {label}
      </label>
      <div className={s.selectWrap}>
        <select {...fieldProps(f)} className={`${s.input} ${s.select}`} onChange={(e) => set(f)(e.target.value)}>
          <option value="" disabled>
            {c.choosePrompt}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" size={20} className={s.chevron} />
      </div>
      {errorText(f)}
    </div>
  );

  // Step 1 ------------------------------------------------------------------
  if (step === 1) {
    return (
      <div id={id} className={compact ? `${s.card} ${s.compact} ${s.compactStart}` : s.card}>
        <div className={s.topRow}>
          <span />
          <span className={s.stepLabel}>{stepLabel(1)}</span>
        </div>
        <h2 ref={headingRef} tabIndex={-1} className={s.title}>
          {title}
        </h2>
        <form className={s.form} method="post" noValidate onSubmit={(e) => submit(e, ["name", "email", "need"], 2)}>
          {textField("name", c.nameLabel, "text", "name")}
          {textField("email", c.emailLabel, "email", "email")}
          {selectField("need", c.needLabel, c.needOptions)}
          <Button type="submit" fullWidth="always" className={s.submit}>
            {c.continueLabel}
          </Button>
          {step1Note && <p className={s.note}>{step1Note}</p>}
        </form>
      </div>
    );
  }

  // Step 2 (D1) ---------------------------------------------------------------
  if (step === 2) {
    return (
      <div id={id} className={`${s.card} ${s.compact}`}>
        <div className={s.topRow}>
          <button type="button" className={s.back} onClick={() => setStep(1)}>
            <span aria-hidden="true">←</span> {c.backLabel}
          </button>
          <span className={s.stepLabel}>{stepLabel(2)}</span>
        </div>
        <h2 ref={headingRef} tabIndex={-1} className={s.title}>
          {c.step2Title}
        </h2>
        <form
          method="post"
          className={s.form}
          noValidate
          onSubmit={(e) => submit(e, ["company", "zoho", "teamSize", "timeline"], 3)}
        >
          {textField("company", c.companyLabel, "text", "organization")}

          <fieldset
            className={s.pills}
            aria-invalid={errors.zoho ? true : undefined}
            aria-describedby={errors.zoho ? errorId("zoho") : undefined}
          >
            <legend className={s.legend}>{c.zohoLabel}</legend>
            <div className={s.pillRow}>
              {c.zohoOptions.map((o, i) => (
                <label key={o} className={s.pill}>
                  <input
                    type="radio"
                    name={`${id}-zoho`}
                    required
                    id={i === 0 ? `${id}-zoho` : undefined}
                    value={o}
                    checked={values.zoho === o}
                    onChange={() => set("zoho")(o)}
                  />
                  <span>{o}</span>
                </label>
              ))}
            </div>
            {errorText("zoho")}
          </fieldset>

          <div className={s.pair}>
            {selectField("teamSize", c.teamSizeLabel, c.teamSizeOptions)}
            {selectField("timeline", c.timelineLabel, c.timelineOptions)}
          </div>

          {c.budgetOptions.length > 0 && selectField("budget", c.budgetLabel, c.budgetOptions)}

          <div className={s.field}>
            <label htmlFor={`${id}-message`} className={s.label}>
              {c.messageLabel}
            </label>
            <textarea
              {...fieldProps("message")}
              rows={3}
              className={`${s.input} ${s.textarea}`}
              onChange={(e) => set("message")(e.target.value)}
            />
          </div>

          {/* Honeypot (7.15): off-screen, skipped by keyboard and screen readers. */}
          <div className={s.trap} aria-hidden="true">
            <label htmlFor={`${id}-${HONEYPOT}`}>Leave this field empty</label>
            <input id={`${id}-${HONEYPOT}`} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>

          <Button type="submit" fullWidth="always" className={s.submit}>
            {c.submitLabel}
          </Button>
          <p className={s.note}>{c.privacyNote}</p>
        </form>
      </div>
    );
  }

  // Success + booking (D2) ----------------------------------------------------
  return (
    <div id={id} className={`${s.card} ${s.compact}`}>
      <div className={s.successHead}>
        <span className={s.tick} aria-hidden="true">
          <Icon name="check" size={16} />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className={s.title}>
          {c.success.title}
        </h2>
      </div>
      <p className={s.successText}>{c.success.text}</p>
      <BookingCalendar content={c.success} fallback={successFallback} />
    </div>
  );
}
