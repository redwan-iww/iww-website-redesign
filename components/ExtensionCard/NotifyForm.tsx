"use client";

import { type FormEvent, useId, useState } from "react";
import s from "./ExtensionCard.module.css";

type Props = {
  product: string; // for the field's accessible name
  labels: { email: string; button: string; thanks: string; error: string };
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * "Notify me" email field on a coming-soon extension card.
 * Front end only: the Zoho Campaigns list is connected in phase 7.
 */
export function NotifyForm({ product, labels }: Props) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState(EMAIL.test(email.trim()) ? "done" : "error");
  }

  if (state === "done") {
    return (
      <p className={s.notifyDone} role="status">
        {labels.thanks}
      </p>
    );
  }

  return (
    <form className={s.notify} method="post" noValidate onSubmit={submit}>
      <label htmlFor={id} className="visually-hidden">
        {labels.email} ({product})
      </label>
      <input
        id={id}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={labels.email}
        value={email}
        aria-invalid={state === "error" ? true : undefined}
        aria-describedby={state === "error" ? `${id}-error` : undefined}
        className={s.notifyInput}
        onChange={(e) => {
          setEmail(e.target.value);
          if (state === "error") setState("idle");
        }}
      />
      <button type="submit" className={s.notifyButton}>
        {labels.button}
      </button>
      {state === "error" && (
        <p id={`${id}-error`} className={s.notifyError}>
          {labels.error}
        </p>
      )}
    </form>
  );
}
