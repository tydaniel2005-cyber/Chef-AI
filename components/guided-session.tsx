"use client";

import { useMemo, useState } from "react";

type Step = {
  id: string;
  order: number;
  instruction: string;
  timerSeconds: number | null;
  sensoryCue: string;
  techniqueMedia: string;
  expectedLookMedia: string;
};

type Props = {
  title: string;
  steps: Step[];
};

const guidanceCopy = {
  FULL: "Detailed coaching enabled. Read cues and technique tips before moving on.",
  MINIMAL: "Minimal coaching enabled. Quick concise pointers only.",
  CRITICAL: "Critical-only mode. You will only see safety and essential actions.",
} as const;

export function GuidedSession({ title, steps }: Props) {
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [mode, setMode] = useState<keyof typeof guidanceCopy>("FULL");

  const current = steps[index];
  const isDone = useMemo(() => completed.includes(current?.id ?? ""), [completed, current]);

  if (!current) {
    return <p>No steps available.</p>;
  }

  const markComplete = () => {
    if (!completed.includes(current.id)) setCompleted((prev) => [...prev, current.id]);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <h1 className="text-2xl font-bold">Guided session: {title}</h1>
        <p className="text-sm text-slate-600">Current step always stays visible. Use checkboxes to track progress.</p>
        <div className="mt-2 flex flex-wrap gap-2 text-sm">
          {(["FULL", "MINIMAL", "CRITICAL"] as const).map((level) => (
            <button
              key={level}
              onClick={() => setMode(level)}
              className={`rounded border px-3 py-1 ${mode === level ? "bg-slate-900 text-white" : "bg-white"}`}
            >
              {level}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-indigo-700">{guidanceCopy[mode]}</p>
      </section>

      <section className="card space-y-3">
        <h2 className="font-semibold">Step {current.order}</h2>
        <p>{current.instruction}</p>
        <p className="text-sm text-slate-700">Cue: {current.sensoryCue}</p>
        <p className="text-sm text-slate-700">Timer: {current.timerSeconds ? `${Math.round(current.timerSeconds / 60)} min` : "No fixed timer"}</p>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase text-slate-500">Technique demo</p>
            <img src={current.techniqueMedia} alt="Technique demonstration placeholder" className="mt-1 h-44 w-full rounded object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500">Expected look</p>
            <img src={current.expectedLookMedia} alt="Expected food appearance" className="mt-1 h-44 w-full rounded object-cover" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded bg-emerald-600 px-3 py-1 text-white" onClick={markComplete}>Mark step complete</button>
          <button className="rounded border px-3 py-1" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>Previous</button>
          <button className="rounded border px-3 py-1" disabled={index === steps.length - 1} onClick={() => setIndex((i) => i + 1)}>Next</button>
        </div>
        {isDone && <p className="text-sm text-emerald-700">Step completed ✔</p>}
      </section>

      <section className="card">
        <h3 className="font-semibold">Checklist progress</h3>
        <ul className="mt-2 space-y-1 text-sm">
          {steps.map((step) => (
            <li key={step.id}>
              <label className="flex items-center gap-2">
                <input type="checkbox" readOnly checked={completed.includes(step.id)} />
                <span>Step {step.order}: {step.instruction}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
