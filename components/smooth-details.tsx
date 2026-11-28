"use client";

import { useRef, type ReactNode } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * A native <details> that animates its height when opening and closing.
 * Keyboard support and screen-reader state still come from the element itself;
 * this only intercepts the summary click to run the animation, and falls back
 * to an instant toggle when the user prefers reduced motion.
 */
export function SmoothDetails({
  summary,
  children,
  className = "",
  summaryClassName = "",
}: {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  summaryClassName?: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const anim = useRef<Animation | null>(null);
  const closing = useRef(false);

  const onClick = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();

    const summaryEl = el.querySelector("summary")!;
    const start = el.getBoundingClientRect().height;
    anim.current?.cancel();
    el.style.overflow = "hidden";

    const opening = !el.open || closing.current;
    // data-state flips immediately so the icon and answer react at the start of the motion.
    el.dataset.state = opening ? "open" : "closed";
    let end: number;
    if (opening) {
      closing.current = false;
      el.style.height = `${start}px`;
      el.open = true;
      el.style.height = "";
      end = el.getBoundingClientRect().height;
    } else {
      closing.current = true;
      end = summaryEl.getBoundingClientRect().height + borderY(el);
    }

    const duration = Math.min(420, 220 + Math.abs(end - start) * 0.6);
    const a = el.animate({ height: [`${start}px`, `${end}px`] }, { duration, easing: EASE });
    anim.current = a;
    a.onfinish = () => {
      if (closing.current) el.open = false;
      closing.current = false;
      anim.current = null;
      el.style.overflow = "";
    };
    a.oncancel = () => {
      el.style.overflow = "";
    };
  };

  return (
    <details ref={ref} className={className}>
      <summary className={summaryClassName} onClick={onClick}>
        {summary}
      </summary>
      {children}
    </details>
  );
}

function borderY(el: HTMLElement) {
  const s = getComputedStyle(el);
  return parseFloat(s.borderTopWidth) + parseFloat(s.borderBottomWidth);
}
