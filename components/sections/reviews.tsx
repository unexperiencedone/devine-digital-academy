import { ArrowUpRight, Star } from "lucide-react";
import { Heading, Section } from "../ui";
import { SwipeRow } from "../swipe-row";
import { GOOGLE_REVIEWS_URL, REVIEWS } from "@/lib/content";

function Stars() {
  return (
    <div className="flex gap-0.5 text-accent" role="img" aria-label="Rated 5 out of 5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <Section id="reviews">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading className="max-w-xl">What students say on Google</Heading>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[15px] font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          Read all reviews on Google <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>

      <div className="mt-8 md:mt-10">
        <SwipeRow
          label="Google reviews"
          itemClassName="w-[84%] sm:w-[55%] md:mb-5 md:break-inside-avoid"
          desktopClassName="md:block md:columns-2 md:gap-5 lg:columns-3"
        >
          {REVIEWS.map((review) => (
            <figure key={review.name} className="card flex h-full flex-col p-5 sm:p-6">
              <Stars />
              <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-ink">
                <p>&ldquo;{review.text}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-panel font-semibold text-on-panel"
                >
                  {review.name.charAt(0).toUpperCase()}
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold capitalize">{review.name}</span>
                  <a
                    href={review.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-ink-2 underline-offset-2 hover:text-ink hover:underline"
                  >
                    Google review
                  </a>
                </span>
              </figcaption>
            </figure>
          ))}
        </SwipeRow>
      </div>
    </Section>
  );
}
