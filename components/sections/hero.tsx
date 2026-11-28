import Image from "next/image";
import { Container } from "../ui";
import { CampaignBuilder } from "../campaign-builder";
import { MENTOR } from "@/lib/content";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Faint dashboard grid behind the hero. */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <Container className="relative grid gap-6 pb-10 pt-5 md:pt-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-center lg:gap-14 lg:pb-16 lg:pt-14">
        <div>
          <div className="enter flex items-center gap-3" style={{ "--i": 0 } as React.CSSProperties}>
            <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-panel ring-2 ring-accent/60">
              <Image
                src="/devine_mentor.jpeg"
                alt=""
                fill
                sizes="40px"
                loading="eager"
                className="object-cover object-[50%_22%] scale-[1.9] origin-[50%_28%]"
              />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">{MENTOR.name}</span>
              <span className="block text-xs text-ink-2">Lead strategist, {MENTOR.years} yrs in performance marketing</span>
            </span>
          </div>

          <h1
            className="enter mt-4 font-display text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl lg:mt-6 lg:text-[3.6rem]"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Learn digital marketing. Start earning from home.
          </h1>
          <p
            className="enter mt-5 hidden max-w-[34rem] text-lg leading-relaxed text-ink-2 sm:block"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            30 practical video lessons in Hindi. Run ads, find clients, get paid. Certificate included. Pick a goal to
            see where the course takes you.
          </p>
        </div>

        <div className="enter" style={{ "--i": 2 } as React.CSSProperties}>
          <CampaignBuilder />
        </div>
      </Container>
    </section>
  );
}
