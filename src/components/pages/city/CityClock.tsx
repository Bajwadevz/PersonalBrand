"use client";

import { useEffect, useState } from "react";
import "./city-clock.css";

/**
 * Live local time for one Australian city, plus a business-hours overlap chart
 * against a second time zone. Everything is computed in the browser with Intl,
 * so daylight saving is handled automatically. The server render shows the
 * static `fallback` text (no hydration mismatch, still useful without JS).
 */

const START = 6; // chart window, in the city's own time
const END = 20;
const SPAN = END - START;

const ABBREVIATIONS: Record<string, Record<string, string>> = {
  "Australia/Perth": { "8": "AWST" },
  "Australia/Adelaide": { "9.5": "ACST", "10.5": "ACDT" },
  "Australia/Brisbane": { "10": "AEST" },
  "Australia/Sydney": { "10": "AEST", "11": "AEDT" },
  "Australia/Melbourne": { "10": "AEST", "11": "AEDT" },
};

function offsetHours(zone: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-AU", { timeZone: zone, timeZoneName: "shortOffset" }).formatToParts(at);
  const raw = parts.find(p => p.type === "timeZoneName")?.value ?? "GMT";
  const m = raw.match(/GMT([+-]\d+)(?::(\d+))?/);
  if (!m) return 0;
  const h = Number(m[1]);
  return h + Math.sign(h) * (Number(m[2] ?? 0) / 60);
}

function utcLabel(offset: number) {
  const whole = Math.trunc(offset);
  const mins = Math.round(Math.abs(offset - whole) * 60);
  return `UTC${offset >= 0 ? "+" : ""}${whole}${mins ? `:${String(mins).padStart(2, "0")}` : ""}`;
}

function abbreviation(zone: string, offset: number) {
  return ABBREVIATIONS[zone]?.[String(offset)] ?? utcLabel(offset);
}

function fmtHour(h: number) {
  const whole = Math.floor(h);
  const mins = Math.round((h - whole) * 60);
  const suffix = whole >= 12 ? "pm" : "am";
  const twelve = whole % 12 === 0 ? 12 : whole % 12;
  return `${twelve}${mins ? `:${String(mins).padStart(2, "0")}` : ""}${suffix}`;
}

function fmtDiff(hours: number) {
  const abs = Math.abs(hours);
  if (abs === 0.5) return "half an hour";
  if (abs === 1) return "1 hour";
  return `${abs} hours`;
}

const pct = (h: number) => `${((Math.min(END, Math.max(START, h)) - START) / SPAN) * 100}%`;

type State = { time: string; day: string; hour: number; diff: number; zoneLabel: string; compareLabel: string };

export type CityClockProps = {
  /** IANA zone of the city the page is about, for example "Australia/Brisbane". */
  zone: string;
  /** Short city name used in labels, for example "Brisbane". */
  city: string;
  /** Second zone drawn on the overlap chart. */
  compareZone: string;
  /** Short label for the chart row, for example "Syd / Melb". */
  compareShort: string;
  /** Name used in the caption, for example "Sydney and Melbourne". */
  compareName: string;
  /** Shown before the browser has computed anything, and without JavaScript. */
  fallback: { label: string; day: string; caption: string };
  /** Closing sentence of the caption, for example "We book Perth calls in Perth hours." */
  closing: string;
};

export default function CityClock({ zone, city, compareZone, compareShort, compareName, fallback, closing }: CityClockProps) {
  const [s, setS] = useState<State | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const own = offsetHours(zone, now);
      const other = offsetHours(compareZone, now);
      const parts = new Intl.DateTimeFormat("en-AU", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: false }).formatToParts(now);
      const hh = Number(parts.find(p => p.type === "hour")?.value ?? 0) % 24;
      const mm = Number(parts.find(p => p.type === "minute")?.value ?? 0);
      setS({
        time: new Intl.DateTimeFormat("en-AU", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true }).format(now),
        day: new Intl.DateTimeFormat("en-AU", { timeZone: zone, weekday: "long", day: "numeric", month: "long" }).format(now),
        hour: hh + mm / 60,
        diff: other - own,
        zoneLabel: `${abbreviation(zone, own)} (${utcLabel(own)})`,
        compareLabel: abbreviation(compareZone, other),
      });
    };
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [zone, compareZone]);

  const diff = s?.diff ?? 0;
  const otherStart = 9 - diff; // the other zone's 9am, in this city's time
  const otherEnd = 17 - diff;
  const overlapStart = Math.max(9, otherStart);
  const overlapEnd = Math.min(17, otherEnd);
  const nowInRange = s && s.hour >= START && s.hour <= END;
  const open = s ? s.hour >= 9 && s.hour < 17 : false;
  const verb = / and /.test(compareName) ? "are" : "is";
  const captionId =`cityclock-cap-${city.toLowerCase().replace(/\W+/g, "-")}`;

  return (
    <div className="cityclock glass">
      <div>
        <span className="cityclock-label">
          <span className={`cityclock-live${open ? " is-open" : ""}`} aria-hidden="true" />
          {city} time · {s ? s.zoneLabel : fallback.label}
        </span>
        <p className="cityclock-time" aria-live="off">
          {s ? <time suppressHydrationWarning>{s.time}</time> : <span>{fallback.label.split(" ")[0]}</span>}
        </p>
        <p className="cityclock-day">
          {s ? <>{s.day} · {open ? "within business hours" : "outside business hours"}</> : fallback.day}
        </p>
      </div>

      <figure className="cityclock-overlap" aria-labelledby={captionId}>
        <div className="cityclock-axis" aria-hidden="true">
          {[6, 9, 12, 15, 18].map(h => <span key={h} style={{ left: pct(h) }}>{fmtHour(h)}</span>)}
        </div>
        <div className="cityclock-rows">
          <div className="cityclock-row">
            <span className="cityclock-row-name">{city}</span>
            <span className="cityclock-track">
              <span className="cityclock-bar cityclock-bar-own" style={{ left: pct(9), right: `calc(100% - ${pct(17)})` }} />
            </span>
          </div>
          <div className="cityclock-row">
            <span className="cityclock-row-name">{compareShort}</span>
            <span className="cityclock-track">
              <span className="cityclock-bar cityclock-bar-other" style={{ left: pct(otherStart), right: `calc(100% - ${pct(otherEnd)})` }} />
            </span>
          </div>
          <div className="cityclock-row cityclock-row-overlap">
            <span className="cityclock-row-name">Overlap</span>
            <span className="cityclock-track">
              <span className="cityclock-bar cityclock-bar-both" style={{ left: pct(overlapStart), right: `calc(100% - ${pct(overlapEnd)})` }} />
            </span>
          </div>
          {nowInRange && <span className="cityclock-now-layer" aria-hidden="true"><span className="cityclock-now" style={{ left: pct(s.hour) }}><span>now</span></span></span>}
        </div>
        <figcaption id={captionId}>
          {s
            ? <>{diff === 0 ? <>{compareName} {verb} on the same time as {city} right now ({s.compareLabel}).</> : <>{compareName} {verb} {fmtDiff(diff)} {diff > 0 ? "ahead" : "behind"} ({s.compareLabel}).</>} 9am to 5pm in both overlaps from <strong>{fmtHour(overlapStart)} to {fmtHour(overlapEnd)} {city} time</strong>. {closing}</>
            : <>{fallback.caption} {closing}</>}
        </figcaption>
      </figure>
    </div>
  );
}
