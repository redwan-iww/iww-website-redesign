"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import type { LeadFormContent } from "@/content/types";
import s from "./LeadForm.module.css";

type Props = {
  content: LeadFormContent["success"];
  fallback: string;
};

const LOCALE = "en-AU";

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Weekdays from tomorrow are available (stand-in rule until Zoho Bookings supplies real slots). */
function isAvailable(day: Date, today: Date) {
  const dow = day.getDay();
  return day > today && dow !== 0 && dow !== 6;
}

function firstAvailable(today: Date) {
  const d = new Date(today);
  do d.setDate(d.getDate() + 1);
  while (!isAvailable(d, today));
  return d;
}

/**
 * STAND-IN booking calendar (D2 mock). Looks like the mock: month view, one day
 * selected, 4 time slots, time-zone note, "Confirm booking". NOTHING IS BOOKED:
 * step 7.17 replaces this with the embedded Zoho Bookings widget.
 */
export function BookingCalendar({ content: c, fallback }: Props) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [selected, setSelected] = useState<Date>(() => firstAvailable(today));
  const [month, setMonth] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));
  const [slot, setSlot] = useState<string>(c.slots[1] ?? c.slots[0]);
  const [booked, setBooked] = useState(false);

  const monthLabel = month.toLocaleDateString(LOCALE, { month: "long", year: "numeric" });
  const dayLabel = selected.toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" });
  const weekdays = useMemo(() => {
    // Monday-first single letters: M T W T F S S
    const monday = new Date(2024, 0, 1);
    return Array.from({ length: 7 }, (_, i) =>
      new Date(monday.getFullYear(), 0, 1 + i).toLocaleDateString(LOCALE, { weekday: "narrow" }),
    );
  }, []);

  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7; // Monday = 0
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
    ];
  }, [month]);

  const isCurrentMonth = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();

  if (booked) {
    return (
      <p className={s.booked} role="status">
        {c.booked.replace("{date}", dayLabel).replace("{time}", slot)}
      </p>
    );
  }

  return (
    <div className={s.booking}>
      <div className={s.calHead}>
        <button
          type="button"
          className={s.calNav}
          aria-label={c.prevMonthLabel}
          disabled={isCurrentMonth}
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
        >
          <Icon name="chevron-right" size={18} className={s.flip} />
        </button>
        <p className={s.calMonth} aria-live="polite">
          {monthLabel}
        </p>
        <button
          type="button"
          className={s.calNav}
          aria-label={c.nextMonthLabel}
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
        >
          <Icon name="chevron-right" size={18} />
        </button>
      </div>

      <div className={s.calGrid} role="group" aria-label={monthLabel}>
        {weekdays.map((w, i) => (
          <span key={`w${i}`} className={s.calWeekday} aria-hidden="true">
            {w}
          </span>
        ))}
        {cells.map((d, i) =>
          d ? (
            <button
              key={d.toISOString()}
              type="button"
              className={s.calDay}
              disabled={!isAvailable(d, today)}
              aria-pressed={d.getTime() === selected.getTime()}
              aria-label={d.toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" })}
              onClick={() => setSelected(d)}
            >
              {d.getDate()}
            </button>
          ) : (
            <span key={`e${i}`} />
          ),
        )}
      </div>

      <p className={s.dayLabel}>{dayLabel}</p>
      <div className={s.slots} role="group" aria-label={dayLabel}>
        {c.slots.map((t) => (
          <button key={t} type="button" className={s.slot} aria-pressed={t === slot} onClick={() => setSlot(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className={s.tzNote}>{c.timeZoneNote}</p>

      <Button type="button" fullWidth="always" className={s.submit} onClick={() => setBooked(true)}>
        {c.confirmLabel}
      </Button>
      <p className={s.note}>{fallback}</p>
    </div>
  );
}
