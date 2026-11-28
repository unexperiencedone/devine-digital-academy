"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

type Props = {
  id: string;
  title: string;
  /** "wide" for 16:9 videos, "short" for 9:16 YouTube Shorts. */
  shape?: "wide" | "short";
  sizes: string;
};

/**
 * Shows a YouTube thumbnail and only loads the (heavy) iframe once the
 * visitor asks for it. Keeps the page fast on mobile data.
 */
export function VideoFacade({ id, title, shape = "wide", sizes }: Props) {
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const ratio = shape === "wide" ? "aspect-video" : "aspect-[9/16]";
  const thumb =
    shape === "wide"
      ? `https://img.youtube.com/vi/${id}/sddefault.jpg`
      : `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

  if (playing) {
    return (
      <div className={`relative overflow-hidden rounded-[var(--radius-card)] bg-panel ${ratio}`}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          className="absolute inset-0 size-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`group relative block w-full overflow-hidden rounded-[var(--radius-card)] bg-panel ${ratio}`}
      aria-label={`Play video: ${title}`}
    >
      {thumbFailed ? (
        // Thumbnail missing (video removed or private). Show a calm branded tile instead of a broken image.
        <span className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_110%,color-mix(in_oklab,var(--accent)_35%,transparent),transparent)]" />
      ) : (
        <Image
          src={thumb}
          alt=""
          fill
          sizes={sizes}
          onError={() => setThumbFailed(true)}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
      <span
        className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-on-accent shadow-lg transition-transform duration-300 group-hover:scale-110 group-active:scale-95 ${
          shape === "wide" ? "size-16" : "size-12"
        }`}
      >
        <Play size={shape === "wide" ? 26 : 20} fill="currentColor" strokeWidth={0} className="translate-x-0.5" />
      </span>
    </button>
  );
}
