import { Heading, Section } from "../ui";
import { PRICE, STEPS } from "@/lib/content";

/** What happens after tapping Enroll, laid out like a campaign's delivery steps. */
export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-surface">
      <Heading>From {PRICE} to certified in four steps</Heading>

      <ol className="relative mt-6 grid gap-0 md:mt-12 md:grid-cols-4 md:gap-6">
        {/* Connector: vertical on phones, horizontal from md up. */}
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[15px] top-6 border-l border-dashed border-line md:bottom-auto md:left-4 md:right-4 md:top-[15px] md:border-l-0 md:border-t"
        />
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0 md:block md:pb-0">
            <span
              className={`relative grid size-8 shrink-0 place-items-center rounded-full font-mono text-[13px] font-semibold tabular-nums ${
                i === STEPS.length - 1 ? "bg-accent text-on-accent" : "border border-line bg-bg text-ink"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-1 md:mt-4 md:pt-0">
              <h3 className="font-semibold leading-snug">{step.title}</h3>
              <p className="mt-1 text-[15px] leading-snug text-ink-2">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
