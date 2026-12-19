"use client";

import { useEffect, useRef, useState } from "react";
import { funnelEvent } from "@/lib/funnel-events";
import { fitQuestions, QUESTION_COUNT, scoreAnswers, scoredQuestions, type TeamKey } from "@/lib/scorecard";
import ScorecardResult from "./ScorecardResult";

type Step = { id: string; question: string; options: { value: string; label: string }[] };
const steps: Step[] = [
  ...scoredQuestions.map(q => ({ id: q.id, question: q.question, options: q.answers.map((label, points) => ({ value: String(points), label })) })),
  ...fitQuestions.map(q => ({ id: q.id, question: q.question, options: q.options.map(([value, label]) => ({ value, label })) })),
];

/**
 * Server HTML is the full GET form (works without JavaScript). After mount it becomes one
 * question per screen with a progress bar, a Back button and focus moved to each question.
 * Nothing leaves the browser except the label-only scorecard events.
 */
export default function ScorecardClient({ callLabel }: { callLabel: string }) {
  const [enhanced, setEnhanced] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const done = step >= QUESTION_COUNT;

  // Progressive enhancement: switch to the stepper only once JavaScript runs.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setEnhanced(true); }, []);

  useEffect(() => {
    if (!enhanced || step === 0 && !started.current) return;
    if (done) live.current?.querySelector<HTMLElement>("#scorecard-result-title")?.focus();
    else heading.current?.focus();
  }, [step, enhanced, done]);

  const result = done ? scoreAnswers({ scores: scoredQuestions.map(q => Number(answers[q.id])), team: answers.q8 as TeamKey }) : null;

  function choose(id: string, value: string) {
    if (!started.current) { started.current = true; funnelEvent("scorecard_start"); }
    const next = { ...answers, [id]: value };
    setAnswers(next);
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep >= QUESTION_COUNT) {
      const r = scoreAnswers({ scores: scoredQuestions.map(q => Number(next[q.id])), team: next.q8 as TeamKey });
      funnelEvent("scorecard_complete", { band: r.band });
    }
  }

  if (!enhanced) {
    return (
      <form className="scorecard-form" method="get" action="/tools/scorecard">
        {steps.map((s, i) => (
          <fieldset key={s.id} className="scorecard-q">
            <legend><span className="scorecard-n">{i + 1} of {QUESTION_COUNT}</span> {s.question}</legend>
            <div className="scorecard-options">
              {s.options.map(o => <label key={o.value} className="scorecard-option"><input type="radio" name={s.id} value={o.value} required /><span>{o.label}</span></label>)}
            </div>
          </fieldset>
        ))}
        <button type="submit" className="agency-button">See my score</button>
      </form>
    );
  }

  const current = steps[Math.min(step, QUESTION_COUNT - 1)];
  return (
    <div className="scorecard-stepper">
      <div className="scorecard-progress" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={QUESTION_COUNT} aria-valuenow={Math.min(step, QUESTION_COUNT)}>
        <span style={{ transform: `scaleX(${Math.min(step, QUESTION_COUNT) / QUESTION_COUNT})` }} />
      </div>
      <div aria-live="polite" ref={live}>
        {result && <ScorecardResult result={result} callLabel={callLabel} focusable />}
      </div>
      {!done && (
        <div className="scorecard-q" role="group" aria-labelledby="scorecard-q-title">
          <p className="scorecard-n">Question {step + 1} of {QUESTION_COUNT}</p>
          <h2 id="scorecard-q-title" ref={heading} tabIndex={-1}>{current.question}</h2>
          <div className="scorecard-options">
            {current.options.map(o => (
              <button key={o.value} type="button" className="scorecard-option" aria-pressed={answers[current.id] === o.value} onClick={() => choose(current.id, o.value)}>
                <span>{o.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="scorecard-nav">
        {step > 0 && <button type="button" className="scorecard-back" onClick={() => setStep(s => Math.max(0, s - 1))}>← Back</button>}
        {done && <button type="button" className="scorecard-back" onClick={() => { setAnswers({}); setStep(0); }}>Start again</button>}
      </div>
    </div>
  );
}
