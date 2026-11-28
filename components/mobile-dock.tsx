"use client";

import { useEffect, useState } from "react";
import { BookOpen, CircleHelp, Star } from "lucide-react";
import { EnrollButton } from "./enroll";

const LINKS = [
  { id: "curriculum", label: "Course", icon: BookOpen },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "faq", label: "FAQ", icon: CircleHelp },
];

/**
 * Phone-only bottom dock: section links in the thumb zone plus the enroll
 * button, always in reach. The link for the section on screen is highlighted.
 */
export function MobileDock() {
  const [current, setCurrent] = useState<string | null>(null);
  // The hero has its own enroll button, so the dock only shows one after the hero.
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -80px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    // A thin band across the middle of the screen decides which section is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
          else setCurrent((prev) => (prev === entry.target.id ? null : prev));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-1">
        {LINKS.map(({ id, label, icon: Icon }) => {
          const active = current === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active ? "location" : undefined}
              className={`flex h-12 min-w-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
                active ? "text-accent-text" : "text-ink-2"
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.25 : 1.75} aria-hidden="true" />
              {label}
            </a>
          );
        })}
        <div
          className={`dock-cta shrink-0 overflow-hidden ${heroVisible ? "max-w-0 opacity-0" : "max-w-52 opacity-100"}`}
          inert={heroVisible}
        >
          <EnrollButton size="sm" className="ml-1 h-11 px-4" />
        </div>
      </div>
    </nav>
  );
}
