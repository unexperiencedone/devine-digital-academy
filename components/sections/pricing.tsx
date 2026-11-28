import { Check, Lock } from "lucide-react";
import { Eyebrow, Heading, Section } from "../ui";
import { EnrollButton } from "../enroll";
import { INCLUDED, INSTITUTE_PRICE_RANGE, OUTCOMES, PRICE } from "@/lib/content";

export function Pricing() {
  return (
    <Section id="pricing">
      <Eyebrow>One-time fee</Eyebrow>
      <Heading className="mt-3">Everything in the course, for {PRICE}</Heading>

      <div className="card soft-shadow mt-6 grid overflow-hidden md:mt-12 md:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between gap-6 bg-panel p-6 text-on-panel sm:p-10">
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-on-panel-2">Digital Marketing Certification</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold">
                <span className="size-1.5 rounded-full bg-[var(--live)]" aria-hidden="true" />
                Open
              </span>
            </div>
            <p className="mt-4 font-mono text-6xl font-semibold tracking-[-0.04em] tabular-nums">{PRICE}</p>
            <p className="mt-2 text-on-panel-2">One-time payment. No subscription.</p>
            <p className="mt-4 text-[15px] leading-relaxed text-on-panel-2">
              Most institutes charge {INSTITUTE_PRICE_RANGE} for similar training.
            </p>
          </div>

          <p className="border-t border-dashed border-white/15 pt-5 text-[15px] leading-relaxed text-on-panel-2">
            <span className="font-semibold text-on-panel">You leave able to </span>
            {new Intl.ListFormat("en", { type: "conjunction" }).format(
              OUTCOMES.map((o) => o.charAt(0).toLowerCase() + o.slice(1)),
            )}
            .
          </p>

          <div>
            <EnrollButton size="lg" className="w-full" />
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-on-panel-2">
              <Lock size={12} strokeWidth={2} aria-hidden="true" />
              Secure payment by Razorpay
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <h3 className="font-display text-xl font-semibold tracking-tight">What you get</h3>
          <ul className="mt-5 grid gap-3.5">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check size={20} strokeWidth={2.25} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                <span className="text-[16px] leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
