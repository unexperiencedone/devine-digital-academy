import { Plus } from "lucide-react";
import { Heading, Section } from "../ui";
import { SmoothDetails } from "../smooth-details";
import { FAQS, SUPPORT_EMAIL } from "@/lib/content";

export function Faq() {
  return (
    <Section id="faq" className="bg-surface">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Heading>Questions before you enroll</Heading>
          <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-ink-2 sm:mt-5 sm:text-lg">
            Still unsure about something? Email us at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-accent-text underline-offset-4 hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>

        <div className="grid gap-2 sm:gap-3">
          {FAQS.map((faq) => (
            // SmoothDetails is a native <details>, so keyboard and screen-reader support stay built in.
            <SmoothDetails
              key={faq.q}
              className="faq card"
              summaryClassName="flex min-h-14 items-center justify-between gap-6 px-4 py-3.5 text-left font-semibold sm:p-6"
              summary={
                <>
                  <span className="text-[16px] leading-snug sm:text-[17px]">{faq.q}</span>
                  <span className="faq-badge grid size-8 shrink-0 place-items-center rounded-full bg-surface-2">
                    <Plus size={18} strokeWidth={2} className="faq-icon" aria-hidden="true" />
                  </span>
                </>
              }
            >
              <p className="faq-answer px-4 pb-5 text-[16px] leading-relaxed text-ink-2 sm:px-6">{faq.a}</p>
            </SmoothDetails>
          ))}
        </div>
      </div>
    </Section>
  );
}
