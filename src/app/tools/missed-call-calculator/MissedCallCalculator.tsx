"use client";

import { useEffect, useRef, useState } from "react";
import { funnelEvent } from "@/lib/funnel-events";
import { BASE_INPUTS, calculate, jobs, money, payback, PRESETS, type Inputs } from "./model";

type Key = keyof Inputs;
type Field = { key: Key; label: string; hint?: string; unit: "A$" | "%" | ""; min: number; max: number };

const fields: Field[] = [
  { key: "calls", label: "Missed calls per week", unit: "", min: 0, max: 1000 },
  { key: "share", label: "Share that are new job enquiries you could still win", hint: "Not suppliers, existing customers or wrong numbers.", unit: "%", min: 0, max: 100 },
  { key: "booking", label: "Booking rate once you reach them", unit: "%", min: 0, max: 100 },
  { key: "jobValue", label: "Average job value", unit: "A$", min: 0, max: 1000000 },
  { key: "margin", label: "Gross margin", unit: "%", min: 0, max: 100 },
  { key: "build", label: "One-off build cost", unit: "A$", min: 0, max: 1000000 },
  { key: "running", label: "Monthly running cost", unit: "A$", min: 0, max: 100000 },
];

const asText = (inputs: Inputs) => Object.fromEntries(Object.entries(inputs).map(([key, value]) => [key, String(value)])) as Record<Key, string>;

function toNumber(raw: string, field: Field) {
  const value = Number.parseFloat(raw);
  if (!Number.isFinite(value)) return field.min;
  return Math.min(field.max, Math.max(field.min, value));
}

export default function MissedCallCalculator() {
  const [text, setText] = useState<Record<Key, string>>(() => asText(BASE_INPUTS));
  // One tool_used event per page view, on the first valid change.
  const used = useRef(false);
  const markUsed = () => {
    if (used.current) return;
    used.current = true;
    funnelEvent("tool_used", { tool: "missed-call" });
  };
  const inputs = Object.fromEntries(fields.map(field => [field.key, toNumber(text[field.key], field)])) as Inputs;
  const result = calculate(inputs);

  const summary = `Revenue per year ${money(result.revenuePerYear)}. Monthly gross profit after running cost ${money(result.monthlyNet).replace("-", "minus ")}. ${result.paybackMonths === null ? payback(null) : `Pays back the build in ${payback(result.paybackMonths)}`}.`;
  // One spoken update after typing stops, instead of five on every keystroke.
  const [spoken, setSpoken] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => setSpoken(summary), 700);
    return () => window.clearTimeout(timer);
  }, [summary]);

  const activePreset = PRESETS.find(preset => (["calls", "share", "booking", "jobValue"] as const).every(key => inputs[key] === preset[key]))?.name;

  return (
    <div className="mcc">
      <div className="mcc-inputs glass">
        <div className="mcc-presets" role="group" aria-labelledby="mcc-presets-label">
          <span id="mcc-presets-label" className="mcc-caption">Start from an example</span>
          <div>
            {PRESETS.map(preset => (
              <button
                key={preset.name}
                type="button"
                aria-pressed={activePreset === preset.name}
                onClick={() => { markUsed(); setText(current => ({ ...current, calls: String(preset.calls), share: String(preset.share), booking: String(preset.booking), jobValue: String(preset.jobValue) })); }}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>
        <div className="mcc-fields">
          {fields.map(field => {
            const id = `mcc-${field.key}`;
            return (
              <div key={field.key} className="mcc-field">
                <label htmlFor={id}>{field.label}{field.unit && <span className="mcc-unit"> ({field.unit})</span>}</label>
                <input
                  id={id}
                  type="number"
                  inputMode="decimal"
                  min={field.min}
                  max={field.max}
                  step="any"
                  value={text[field.key]}
                  aria-describedby={field.hint ? `${id}-hint` : undefined}
                  onChange={event => {
                    if (Number.isFinite(Number.parseFloat(event.target.value))) markUsed();
                    setText(current => ({ ...current, [field.key]: event.target.value }));
                  }}
                  onBlur={() => setText(current => ({ ...current, [field.key]: String(toNumber(current[field.key], field)) }))}
                />
                {field.hint && <span id={`${id}-hint`} className="mcc-hint">{field.hint}</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mcc-results glass">
        <span className="mcc-caption">Your result</span>
        <dl>
          <div className="mcc-key">
            <dt>Months to pay back the build</dt>
            <dd data-none={result.paybackMonths === null || undefined}>{payback(result.paybackMonths)}</dd>
          </div>
          <div className="mcc-key">
            <dt>Monthly gross profit after running cost</dt>
            <dd data-negative={result.monthlyNet < 0 || undefined}>{money(result.monthlyNet)}</dd>
          </div>
          <div><dt>Jobs recovered per week</dt><dd>{jobs(result.jobsPerWeek)}</dd></div>
          <div><dt>Revenue per year (48 working weeks)</dt><dd>{money(result.revenuePerYear)}</dd></div>
          <div><dt>Gross profit per year</dt><dd>{money(result.grossProfitPerYear)}</dd></div>
        </dl>
        <p className="mcc-foot">An estimate from the numbers you entered. It is not a quote or a promise of results.</p>
        <p className="sr-only" role="status">{spoken}</p>
      </div>
    </div>
  );
}
