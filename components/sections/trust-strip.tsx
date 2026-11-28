import { BadgeCheck, Landmark, MapPin, Star } from "lucide-react";
import { Container } from "../ui";
import { GOOGLE_REVIEWS_URL, INSTITUTE, REVIEWS } from "@/lib/content";

const FACTS = [
  { icon: BadgeCheck, label: INSTITUTE.iso, sub: "Certified institute" },
  { icon: Landmark, label: "MSME registered", sub: "Govt. of India" },
  { icon: MapPin, label: INSTITUTE.city, sub: "Training centre" },
  { icon: Star, label: `${REVIEWS.length} Google reviews`, sub: "Read them on Google", href: GOOGLE_REVIEWS_URL },
];

/** Thin credibility row under the hero. Facts come from the issued certificate and Google. */
export function TrustStrip() {
  return (
    <div className="border-y border-line bg-surface">
      <Container>
        <ul className="grid grid-cols-2 md:grid-cols-4" aria-label="About the academy">
          {FACTS.map(({ icon: Icon, label, sub, href }, i) => {
            const body = (
              <>
                <Icon size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                <span className="min-w-0 leading-tight">
                  <span className="block text-[14px] font-semibold sm:text-[15px]">{label}</span>
                  <span className="mt-0.5 block text-xs text-ink-2">{sub}</span>
                </span>
              </>
            );
            return (
              <li
                key={label}
                className={`border-line py-4 ${i % 2 === 1 ? "border-l pl-4" : "pr-4"} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-l md:px-5 md:first:border-l-0 md:first:pl-0`}
              >
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-accent-text">
                    {body}
                  </a>
                ) : (
                  <span className="flex gap-2.5">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </div>
  );
}
