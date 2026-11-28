import Image from "next/image";
import type { ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-12 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Small topic label. Used sparingly: at most one in every three sections. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold text-accent-text">{children}</p>;
}

export function Heading({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <h2
      className={`font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[2rem] md:text-[2.75rem] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lede({ className = "", children }: { className?: string; children: ReactNode }) {
  return <p className={`max-w-[60ch] text-lg leading-relaxed text-ink-2 ${className}`}>{children}</p>;
}

/**
 * Logo: the academy mark (cut from the issued certificate until the client sends a
 * vector file) beside the name in text, which stays sharp and readable at any size.
 */
export function Wordmark({ priority = false }: { priority?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <Image
        src="/devine_mark.png"
        alt=""
        width={264}
        height={149}
        sizes="50px"
        loading={priority ? "eager" : "lazy"}
        className="h-7 w-auto"
      />
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
        Devine Digital <span className="text-ink-2">Academy</span>
      </span>
    </span>
  );
}
