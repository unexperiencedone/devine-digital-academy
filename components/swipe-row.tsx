"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = {
  children: ReactNode;
  label: string;
  /** Card width on phones. The next card peeking in is the signal that the row swipes. */
  itemClassName?: string;
  /** Tailwind classes for the md+ layout, which replaces the swipe row. */
  desktopClassName?: string;
};

/**
 * Phone: a swipeable row with a "1 / 3" counter and prev/next buttons
 * (every swipe has a button). From md up it becomes a static grid.
 */
export function SwipeRow({
  children,
  label,
  itemClassName = "w-[84%]",
  desktopClassName = "md:grid md:grid-cols-3 md:gap-5",
}: Props) {
  const railRef = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [index, setIndex] = useState(0);

  // Track which card is most in view. A scroll listener on the rail itself
  // (not the window), throttled to one read per frame.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const first = rail.children[0] as HTMLElement | undefined;
        if (!first) return;
        const step = first.offsetWidth + parseFloat(getComputedStyle(rail).columnGap || "0");
        setIndex(Math.min(items.length - 1, Math.max(0, Math.round(rail.scrollLeft / step))));
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  const go = useCallback((to: number) => {
    const rail = railRef.current;
    const target = rail?.children[to] as HTMLElement | undefined;
    const first = rail?.children[0] as HTMLElement | undefined;
    if (!rail || !target || !first) return;
    rail.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: "smooth" });
  }, []);

  return (
    <div>
      <ul
        ref={railRef}
        aria-label={label}
        className={`rail -mx-4 flex scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:overflow-visible md:px-0 md:pb-0 ${desktopClassName}`}
      >
        {items.map((child, i) => (
          <li key={i} className={`shrink-0 md:w-auto ${itemClassName}`}>
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between md:hidden">
        <p className="font-mono text-sm tabular-nums text-ink-2" aria-live="polite">
          {index + 1} / {items.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(Math.max(0, index - 1))}
            disabled={index === 0}
            className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition-opacity disabled:opacity-35"
            aria-label="Previous"
          >
            <ArrowLeft size={18} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => go(Math.min(items.length - 1, index + 1))}
            disabled={index === items.length - 1}
            className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition-opacity disabled:opacity-35"
            aria-label="Next"
          >
            <ArrowRight size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
