import Image from "next/image";
import { Heading, Section } from "../ui";
import { MENTOR } from "@/lib/content";

export function Mentor() {
  return (
    <Section id="mentor" className="bg-surface">
      <div className="grid gap-8 md:grid-cols-[280px_1fr] md:items-center md:gap-14 lg:grid-cols-[360px_1fr]">
        <div className="flex items-center gap-4 md:block">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-panel md:aspect-[4/5] md:size-auto md:w-full">
            <Image
              src="/devine_mentor.jpeg"
              alt={MENTOR.name}
              fill
              sizes="(max-width: 768px) 96px, 360px"
              className="object-cover object-[50%_25%]"
            />
          </div>
          {/* On phones the name sits beside the photo; from md up it moves to the text column. */}
          <div className="md:hidden">
            <p className="font-display text-2xl font-semibold tracking-tight">{MENTOR.name}</p>
            <p className="mt-1 text-sm font-semibold text-accent-text">{MENTOR.role}</p>
          </div>
        </div>

        <div>
          <div className="hidden md:block">
            <Heading>{MENTOR.name}</Heading>
            <p className="mt-2 font-semibold text-accent-text">{MENTOR.role}</p>
          </div>

          <dl className="grid grid-cols-2 gap-3 md:mt-6">
            <div className="rounded-xl bg-surface-2 p-4">
              <dt className="text-xs text-ink-2">Experience</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">{MENTOR.years} yrs</dd>
            </div>
            <div className="rounded-xl bg-surface-2 p-4">
              <dt className="text-xs text-ink-2">Revenue generated</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold">Multi-crore</dd>
            </div>
          </dl>

          <p className="mt-5 text-[16px] leading-relaxed text-ink-2 md:text-[17px]">
            Vivek has built marketing systems and high-converting campaigns for brands, businesses and startups. He teaches{" "}
            <strong className="font-semibold text-ink">real market execution</strong>: profitable ads, real clients and
            income systems you can use straight away.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Areas of expertise">
            {MENTOR.skills.map((skill) => (
              <li key={skill} className="rounded-full bg-surface-2 px-3 py-1.5 text-sm font-medium">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
