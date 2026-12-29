"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./routine-planner.module.css";

const DAYS = [
  { key: "mon", short: "M", label: "Monday" },
  { key: "tue", short: "T", label: "Tuesday" },
  { key: "wed", short: "W", label: "Wednesday" },
  { key: "thu", short: "T", label: "Thursday" },
  { key: "fri", short: "F", label: "Friday" },
  { key: "sat", short: "S", label: "Saturday" },
  { key: "sun", short: "S", label: "Sunday" },
] as const;

const PRESETS = [
  { id: "daily", label: "Every day", days: [0, 1, 2, 3, 4, 5, 6] },
  { id: "weekdays", label: "Weekdays", days: [0, 1, 2, 3, 4] },
  { id: "alternate", label: "Alternate", days: [0, 2, 4, 6] },
  { id: "weekend", label: "Weekends", days: [5, 6] },
] as const;

type BottleOption = "return" | "new";

type RoutinePlannerProps = {
  milkPrice: number;
  bottlePrice: number;
};

export function RoutinePlanner({ milkPrice, bottlePrice }: RoutinePlannerProps) {
  const [selectedDays, setSelectedDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [litres, setLitres] = useState(1);
  const [bottle, setBottle] = useState<BottleOption>("return");

  const activePreset = PRESETS.find(
    (preset) =>
      preset.days.length === selectedDays.length &&
      preset.days.every((day) => selectedDays.includes(day)),
  )?.id;

  const toggleDay = (index: number) => {
    setSelectedDays((current) => {
      if (current.includes(index)) {
        return current.length > 1 ? current.filter((d) => d !== index) : current;
      }
      return [...current, index].sort((a, b) => a - b);
    });
  };

  const deliveriesPerWeek = selectedDays.length;
  const weeklyLitres = deliveriesPerWeek * litres;
  const unitPrice = milkPrice + (bottle === "new" ? bottlePrice : 0);
  const estimatedWeekly = weeklyLitres * unitPrice;
  const estimatedFourWeeks = estimatedWeekly * 4;

  const daySummary =
    deliveriesPerWeek === 7
      ? "Every morning"
      : `${deliveriesPerWeek} ${deliveriesPerWeek === 1 ? "morning" : "mornings"} a week`;

  return (
    <div className={styles.planner} aria-labelledby="routine-planner-title">
      <div className={styles.controls}>
        <div className={styles.header}>
          <p className={styles.kicker}>Try your routine</p>
          <h3 id="routine-planner-title">See what your week looks like.</h3>
          <p className={styles.subcopy}>
            Pick your delivery days and daily quantity to preview an estimate before you sign in.
          </p>
        </div>

        <div className={styles.group}>
          <span className={styles.label}>Quick rhythm</span>
          <div className={styles.presets} role="group" aria-label="Delivery rhythm presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={styles.presetButton}
                aria-pressed={activePreset === preset.id}
                onClick={() => setSelectedDays([...preset.days])}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <span className={styles.label}>Delivery days</span>
          <div className={styles.days} role="group" aria-label="Select delivery days">
            {DAYS.map((day, index) => {
              const selected = selectedDays.includes(index);
              return (
                <button
                  key={day.key}
                  type="button"
                  className={styles.dayButton}
                  aria-label={day.label}
                  aria-pressed={selected}
                  onClick={() => toggleDay(index)}
                >
                  {day.short}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.group}>
            <span className={styles.label} id="litres-per-day-label">
              Litres per delivery
            </span>
            <div className={styles.stepper} role="group" aria-labelledby="litres-per-day-label">
              <button
                type="button"
                aria-label="Decrease litres per delivery"
                disabled={litres <= 1}
                onClick={() => setLitres((current) => Math.max(1, current - 1))}
              >
                −
              </button>
              <output aria-live="polite">
                {litres} L
              </output>
              <button
                type="button"
                aria-label="Increase litres per delivery"
                disabled={litres >= 5}
                onClick={() => setLitres((current) => Math.min(5, current + 1))}
              >
                +
              </button>
            </div>
          </div>

          <div className={styles.group}>
            <span className={styles.label}>Bottle choice</span>
            <div className={styles.bottleToggle} role="group" aria-label="Glass bottle choice">
              <button
                type="button"
                aria-pressed={bottle === "return"}
                onClick={() => setBottle("return")}
              >
                Return bottle
                <span>₹{milkPrice}/L</span>
              </button>
              <button
                type="button"
                aria-pressed={bottle === "new"}
                onClick={() => setBottle("new")}
              >
                New glass bottle
                <span>+₹{bottlePrice}/L</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside className={styles.summary} aria-label="Estimated milk plan summary">
        <div className={styles.summaryTop}>
          <span className={styles.summaryLabel}>Estimated 4-week total</span>
          <strong className={styles.total}>₹{estimatedFourWeeks.toLocaleString("en-IN")}</strong>
          <p className={styles.summaryNote}>{daySummary} · {weeklyLitres} L per week</p>
        </div>

        <dl className={styles.breakdown}>
          <div>
            <dt>Weekly milk</dt>
            <dd>{weeklyLitres} L</dd>
          </div>
          <div>
            <dt>Rate per litre</dt>
            <dd>₹{unitPrice}</dd>
          </div>
          <div>
            <dt>Weekly estimate</dt>
            <dd>₹{estimatedWeekly.toLocaleString("en-IN")}</dd>
          </div>
        </dl>

        <p className={styles.disclaimer}>
          Estimate covers milk{bottle === "new" ? " and new glass bottles" : ""} before choosing exact calendar dates and any applicable fees.
        </p>

        <Link
          className={styles.cta}
          href="/shop/milk"
          prefetch={false}
          data-conversion="plan_cta_click"
          data-location="routine_planner"
        >
          Build this plan in the shop <span aria-hidden="true">↗</span>
        </Link>
        <Link className={styles.secondaryLink} href="/pricing">
          See full pricing &amp; delivery fees
        </Link>
      </aside>
    </div>
  );
}
