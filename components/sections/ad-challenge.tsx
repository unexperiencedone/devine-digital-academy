"use client";

import { useState } from "react";
import { RotateCcw, ThumbsUp, MessageCircle, Share2 } from "lucide-react";
import { Container } from "../ui";
import { CHALLENGE, SITE_URL, moduleByNo } from "@/lib/content";

type AdId = (typeof CHALLENGE.ads)[number]["id"];

const SHARE_URL = `${SITE_URL}/#challenge`;

export function AdChallenge() {
  const [picked, setPicked] = useState<AdId | null>(null);
  const winner = CHALLENGE.ads.find((ad) => ad.winner)!;
  const correct = picked === winner.id;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${CHALLENGE.shareText} ${SHARE_URL}`)}`;

  return (
    <section id="challenge" className="py-12 md:py-24">
      <Container>
        <div className="rounded-[var(--radius-card)] bg-panel p-4 text-on-panel sm:p-8 md:p-10">
          <div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">5-second challenge</p>
              <h2 className="mt-2 font-display text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.02em] text-balance sm:text-[2rem]">
                {CHALLENGE.question}
              </h2>
              <p className="mt-2 text-[15px] text-on-panel-2">{CHALLENGE.context} Tap the one you think won.</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4" role="group" aria-label="Choose an ad">
            {CHALLENGE.ads.map((ad) => {
              const revealed = picked !== null;
              const isPick = picked === ad.id;
              return (
                <button
                  key={ad.id}
                  type="button"
                  onClick={() => setPicked(ad.id)}
                  disabled={revealed}
                  aria-pressed={isPick}
                  className={`group flex flex-col overflow-hidden rounded-2xl bg-surface text-left text-ink ring-2 transition-[transform,box-shadow] enabled:active:scale-[0.98] ${
                    !revealed
                      ? "ring-transparent enabled:hover:ring-accent/60"
                      : ad.winner
                        ? "ring-[var(--live)]"
                        : isPick
                          ? "ring-danger"
                          : "ring-transparent opacity-80"
                  }`}
                >
                  {/* Mini feed-ad mock: page row, creative, CTA bar. */}
                  <span className="flex items-center gap-1.5 px-2.5 pt-2.5">
                    <span className="grid size-5 place-items-center rounded-full bg-accent text-[9px] font-bold text-on-accent">
                      SC
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold leading-tight">{ad.page}</span>
                      <span className="block text-[10px] leading-tight text-ink-2">Sponsored</span>
                    </span>
                    <span className="ml-auto shrink-0 whitespace-nowrap rounded bg-surface-2 px-1.5 font-mono text-[10px] font-semibold uppercase">
                      Ad {ad.id}
                    </span>
                  </span>
                  <span
                    className={`mx-2.5 mt-2 grid aspect-square place-items-center rounded-lg p-3 text-center ${
                      ad.winner ? "bg-[#fde7d4] text-[#7a2e05]" : "bg-[#fde047] text-[#7f1d1d]"
                    }`}
                  >
                    <span
                      className={
                        ad.winner
                          ? "font-display text-[15px] font-semibold leading-tight sm:text-xl"
                          : "font-display text-[14px] font-extrabold uppercase leading-tight tracking-tight sm:text-lg"
                      }
                    >
                      {ad.headline}
                    </span>
                  </span>
                  <span className="px-2.5 pt-2 text-[12px] leading-snug text-ink-2">{ad.body}</span>
                  <span className="mt-auto flex items-center justify-between gap-2 px-2.5 pb-2.5 pt-2">
                    <span className="flex gap-2 text-ink-2" aria-hidden="true">
                      <ThumbsUp size={13} strokeWidth={2} />
                      <MessageCircle size={13} strokeWidth={2} />
                    </span>
                    <span className="whitespace-nowrap rounded-md bg-surface-2 px-2 py-1 text-[11px] font-semibold">{ad.cta}</span>
                  </span>

                  {revealed && (
                    <span className="flip-in grid grid-cols-2 border-t border-dashed border-line bg-surface-2 text-center">
                      <span className="py-2">
                        <span className="block text-[10px] text-ink-2">CTR</span>
                        <span className="block font-mono text-sm font-semibold tabular-nums">{ad.ctr}</span>
                      </span>
                      <span className="border-l border-dashed border-line py-2">
                        <span className="block text-[10px] text-ink-2">Cost/lead</span>
                        <span
                          className={`block font-mono text-sm font-semibold tabular-nums ${
                            ad.winner ? "text-[var(--live-text)]" : ""
                          }`}
                        >
                          {ad.cpl}
                        </span>
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div aria-live="polite">
            {picked && (
              <div className="flip-in mt-5">
                <p className="font-display text-lg font-semibold">
                  {correct ? "Spot on." : "Not quite."} Ad {winner.id.toUpperCase()} won.{" "}
                  <span className="font-sans text-[15px] font-normal text-on-panel-2">{CHALLENGE.verdict}</span>
                </p>
                <p className="mt-2 text-sm text-on-panel-2">
                  Learn this in{" "}
                  {CHALLENGE.modules.map((no, i) => (
                    <span key={no}>
                      {i > 0 && " and "}
                      <span className="font-semibold text-on-panel">
                        Module {no}: {moduleByNo(no).title}
                      </span>
                    </span>
                  ))}
                  .
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn h-11 bg-[#25d366] px-5 text-sm text-[#06301a] hover:bg-[#3ee07a]"
                  >
                    <Share2 size={16} strokeWidth={2} aria-hidden="true" />
                    Challenge a friend on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setPicked(null)}
                    className="btn h-11 px-4 text-sm text-on-panel shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)] hover:bg-white/10"
                  >
                    <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
                    Try again
                  </button>
                </div>
              </div>
            )}
          </div>

          <p className="mt-5 text-[11px] text-on-panel-2/80">Illustrative example for teaching. Not results from a real campaign.</p>
        </div>
      </Container>
    </section>
  );
}
