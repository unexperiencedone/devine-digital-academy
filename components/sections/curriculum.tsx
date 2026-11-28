import Image from "next/image";
import { Eyebrow, Heading, Section } from "../ui";
import { SwipeRow } from "../swipe-row";
import { CURRICULUM, TOOLS } from "@/lib/content";

export function Curriculum() {
  return (
    <Section id="curriculum">
      <Eyebrow>Curriculum</Eyebrow>
      <Heading className="mt-3">Three campaign phases, 30 lessons</Heading>

      <div className="mt-6 md:mt-10">
        <SwipeRow label="Course phases" itemClassName="w-[86%] sm:w-[60%]">
          {CURRICULUM.map((phase, i) => (
            <article key={phase.group} className="card flex h-full flex-col overflow-hidden">
              <header className="flex items-start justify-between gap-3 border-b border-dashed border-line px-5 pb-4 pt-5">
                <div>
                  <p className="whitespace-nowrap font-mono text-xs tabular-nums text-ink-2">
                    Ad set {i + 1} · {phase.modules[0].no}-{phase.modules.at(-1)!.no}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">{phase.group}</h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold">
                  <span className="size-1.5 rounded-full bg-[var(--live)]" aria-hidden="true" />
                  Ready
                </span>
              </header>

              <ol className="grid flex-1 gap-4 px-5 py-5">
                {phase.modules.map((m) => (
                  <li key={m.no} className="flex gap-3">
                    <span className="mt-px font-mono text-sm font-medium tabular-nums text-accent-text">{m.no}</span>
                    <div>
                      <p className="font-semibold leading-snug">{m.title}</p>
                      <p className="mt-0.5 text-sm leading-snug text-ink-2">{m.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {phase.tools.length > 0 && (
                <footer className="flex flex-wrap gap-1.5 px-5 pb-5">
                  {phase.tools.map((tool) => (
                    <span key={tool} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-ink-2">
                      {tool}
                    </span>
                  ))}
                </footer>
              )}
            </article>
          ))}
        </SwipeRow>
      </div>

      <div className="mt-10 md:mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-tight">Tools you will work in</h3>
          <p className="font-mono text-xs tabular-nums text-ink-2">{TOOLS.length} tools</p>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {TOOLS.map((tool) => (
            <li key={tool.name} className="card flex flex-col gap-2.5 p-3.5 sm:flex-row sm:items-start sm:gap-3 sm:p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-white sm:size-9">
                <Image src={tool.logo} alt="" width={20} height={20} className="object-contain" />
              </span>
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold leading-tight">{tool.name}</span>
                <span className="mt-1 block text-[12.5px] leading-snug text-ink-2">{tool.use}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center rounded-[var(--radius-card)] border border-dashed border-line p-3 text-[13px] leading-snug text-ink-2 sm:p-4">
            Plus new AI tools as they are added to the course.
          </li>
        </ul>
      </div>
    </Section>
  );
}
