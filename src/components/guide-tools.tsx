"use client";

import { useId, useState } from "react";
import styles from "./guide-visuals.module.css";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className={styles.slider}>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{value.toLocaleString("en-GB")}</output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

// Twilio and Vapi list prices in USD, checked 6 December 2026. The same
// figures are in the guide's price table: change both together.
const NUMBER_RENT = 3.5;
const RECEIVE_PER_MINUTE = 0.01;
const VOICE_PER_MINUTE = [0.08, 0.13] as const;

function CallCost() {
  const [calls, setCalls] = useState(100);
  const [length, setLength] = useState(3);
  const minutes = calls * length;
  const receiving = minutes * RECEIVE_PER_MINUTE;
  const voice = VOICE_PER_MINUTE.map((rate) => rate * minutes);
  const [low, high] = voice.map((cost) =>
    Math.round(cost + receiving + NUMBER_RENT),
  );
  const parts = [
    { label: "Voice AI, at the higher rate", cost: voice[1] },
    { label: "Receiving the calls", cost: receiving },
    { label: "Phone number", cost: NUMBER_RENT },
  ];
  const top = Math.max(...parts.map((part) => part.cost));

  return (
    <figure className={styles.tool}>
      <figcaption className={styles.heading}>
        Try it: your monthly running cost
      </figcaption>
      <Slider
        label="Calls a month"
        value={calls}
        min={10}
        max={500}
        step={10}
        onChange={setCalls}
      />
      <Slider
        label="Minutes per call"
        value={length}
        min={1}
        max={10}
        step={1}
        onChange={setLength}
      />
      <p className={styles.result} aria-live="polite">
        <strong>
          ${low} to ${high}
        </strong>
        <span>a month for {minutes.toLocaleString("en-GB")} minutes</span>
      </p>
      <ul className={styles.bars}>
        {parts.map((part) => (
          <li key={part.label}>
            <span className={styles.barLabel}>{part.label}</span>
            <strong className={styles.barValue}>${part.cost.toFixed(2)}</strong>
            <span className={styles.track} aria-hidden="true">
              <span
                className={styles.fillLive}
                style={{ width: `${(part.cost / top) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.small}>
        Estimate from Twilio and Vapi list prices checked on 6 December 2026, in
        US dollars. Building the agent is separate.
      </p>
    </figure>
  );
}

// n8n plans billed annually in EUR, checked 6 December 2026. Keep in step with
// the guide's plan table.
const PLANS = [
  { name: "Starter", price: "€20 a month", runs: 2500 },
  { name: "Pro", price: "€50 a month", runs: 10000 },
  { name: "Business", price: "€667 a month", runs: 40000 },
];

function N8nPlan() {
  const [perDay, setPerDay] = useState(50);
  const runs = perDay * 30;
  const plan = PLANS.find((item) => runs <= item.runs);
  const used = plan ? Math.round((runs / plan.runs) * 100) : 100;

  return (
    <figure className={styles.tool}>
      <figcaption className={styles.heading}>
        Try it: which n8n plan fits?
      </figcaption>
      <Slider
        label="Workflow runs a day"
        value={perDay}
        min={5}
        max={1500}
        step={5}
        onChange={setPerDay}
      />
      <p className={styles.result} aria-live="polite">
        <strong>{plan?.name ?? "Enterprise"}</strong>
        <span>
          {plan?.price ?? "Contact sales"} · {runs.toLocaleString("en-GB")} runs
          a month
        </span>
      </p>
      <div className={styles.meter}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.fillLive} style={{ width: `${used}%` }} />
        </span>
        <span>
          {plan
            ? `${used}% of the plan's ${plan.runs.toLocaleString("en-GB")} runs used`
            : "Over the 40,000 runs in the Business plan"}
        </span>
      </div>
      <p className={styles.small}>
        Annual billing, prices checked on 6 December 2026. A 30-day month. One
        run counts once, however many steps it has.
      </p>
    </figure>
  );
}

export function Calculator({ tool }: { tool: "call-cost" | "n8n-plan" }) {
  return tool === "call-cost" ? <CallCost /> : <N8nPlan />;
}

/** Tick-off list. Nothing is stored; it resets when the page reloads. */
export function Checklist({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (item: string) =>
    setDone((current) =>
      current.includes(item)
        ? current.filter((entry) => entry !== item)
        : [...current, item],
    );

  return (
    <fieldset className={styles.tool}>
      <legend className="sr-only">{title}</legend>
      <div className={styles.checkTop}>
        <span className={styles.heading} aria-hidden="true">
          {title}
        </span>
        <span aria-live="polite">
          {done.length} of {items.length} done
        </span>
      </div>
      <span className={styles.track} aria-hidden="true">
        <span
          className={styles.fillLive}
          style={{ width: `${(done.length / items.length) * 100}%` }}
        />
      </span>
      <div className={styles.checks}>
        {items.map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={done.includes(item)}
              onChange={() => toggle(item)}
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
