"use client";

import { useId, useState } from "react";
import { EnrollButton } from "./enroll";
import { GOALS, moduleByNo } from "@/lib/content";

type GoalId = (typeof GOALS)[number]["id"];

/**
 * Hero "campaign builder": pick an objective, the preview panel shows the three
 * modules that matter most for it and what you can do after them.
 */
export function CampaignBuilder() {
  const [goalId, setGoalId] = useState<GoalId>(GOALS[0].id);
  const goal = GOALS.find((g) => g.id === goalId) ?? GOALS[0];
  const labelId = useId();

  return (
    <div className="card soft-shadow overflow-hidden">
      <div className="border-b border-dashed border-line px-4 pb-4 pt-3.5 sm:px-5">
        <p id={labelId} className="text-sm font-semibold">
          Pick your campaign objective
        </p>
        <div role="group" aria-labelledby={labelId} className="mt-3 grid grid-cols-2 gap-2">
          {GOALS.map((g) => {
            const active = g.id === goalId;
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={active}
                onClick={() => setGoalId(g.id)}
                className={`flex h-11 items-center gap-2 rounded-xl border px-2.5 text-left text-[14px] font-semibold sm:gap-2.5 sm:px-3 sm:text-[15px] transition-colors active:scale-[0.98] ${
                  active
                    ? "border-accent bg-accent/12 text-ink"
                    : "border-line bg-bg text-ink-2 hover:border-ink-2/40 hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-4 shrink-0 place-items-center rounded-full border-2 ${
                    active ? "border-accent" : "border-line"
                  }`}
                >
                  {active && <span className="size-1.5 rounded-full bg-accent" />}
                </span>
                {g.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live preview. Re-keyed per goal so the content fades in on change. */}
      <div className="bg-panel px-4 pb-4 pt-4 text-on-panel sm:px-5 sm:pb-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-on-panel-2">Campaign preview</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold">
            <span className="live-dot size-1.5 rounded-full bg-[var(--live)]" aria-hidden="true" />
            Active
          </span>
        </div>

        <div key={goal.id} className="swap-in" aria-live="polite">
          <p className="mt-3 font-display text-lg font-semibold tracking-tight">Plan: {goal.label}</p>
          <ol className="mt-3 grid gap-2">
            {goal.modules.map((no) => {
              const m = moduleByNo(no);
              return (
                <li key={no} className="flex items-baseline gap-3 text-[15px] leading-snug">
                  <span className="font-mono text-xs tabular-nums text-accent">{no}</span>
                  <span>{m.title}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 rounded-lg border border-dashed border-white/20 px-3 py-2.5 text-[14px] leading-snug text-on-panel-2">
            <span className="font-semibold text-on-panel">At one lesson a day, by day 30: </span>
            {goal.milestone}
          </p>
        </div>

        <dl className="mt-3 hidden grid-cols-3 gap-2 text-center sm:grid">
          {[
            ["30", "lessons"],
            ["हिंदी", "language"],
            ["∞", "access"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg bg-white/[0.06] py-2">
              <dt className="sr-only">{label}</dt>
              <dd className="font-mono text-base font-semibold tabular-nums">{value}</dd>
              <dd className="text-[11px] text-on-panel-2" aria-hidden="true">
                {label}
              </dd>
            </div>
          ))}
        </dl>

        <EnrollButton size="lg" className="mt-4 w-full" />
      </div>
    </div>
  );
}
