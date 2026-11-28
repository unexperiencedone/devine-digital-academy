import Image from "next/image";
import { BadgeCheck, Hash, PenLine, ShieldCheck } from "lucide-react";
import { Eyebrow, Heading, Section } from "../ui";
import { INSTITUTE } from "@/lib/content";

const FACTS = [
  { icon: BadgeCheck, title: `From an ${INSTITUTE.iso} certified institute`, desc: "Issued by Devine Digital Academy on completing the course." },
  { icon: Hash, title: "Your own certificate and enrollment number", desc: "Every certificate carries unique numbers and your photo." },
  { icon: ShieldCheck, title: "Verifiable online", desc: "Clients and employers can check it on the academy website." },
  { icon: PenLine, title: `Signed by ${INSTITUTE.director}, Director`, desc: "The same mentor who teaches the course." },
];

export function Certificate() {
  return (
    <Section id="certificate">
      <div className="grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-14">
        <div>
          <Eyebrow>Certificate</Eyebrow>
          <Heading className="mt-3">A certificate you can show and verify</Heading>
        </div>

        <figure className="md:row-span-2 md:col-start-1 md:row-start-1 md:self-center">
          <div className="card soft-shadow overflow-hidden p-2 sm:p-3">
            <Image
              src="/devine_certificate.jpg"
              alt="A Devine Digital Academy certificate issued to a student, with certificate number, ISO 9001:2015 mark and the director's signature"
              width={2560}
              height={1810}
              sizes="(max-width: 768px) 100vw, 600px"
              className="h-auto w-full rounded-lg"
            />
          </div>
          <figcaption className="mt-2 text-xs text-ink-2">A certificate issued to a past student.</figcaption>
        </figure>

        <ul className="grid gap-4 md:col-start-2">
          {FACTS.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-2">
                <Icon size={18} strokeWidth={1.75} className="text-accent-text" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold leading-snug">{title}</span>
                <span className="mt-0.5 block text-sm leading-snug text-ink-2">{desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
