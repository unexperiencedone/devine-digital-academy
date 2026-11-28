"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CircleCheck, Mail, Smartphone } from "lucide-react";
import { Container, Wordmark } from "@/components/ui";
import { SUPPORT_EMAIL } from "@/lib/content";

const STEPS = [
  {
    icon: Mail,
    title: "Check your email",
    body: "Your course login details and app instructions are on their way to the email you used at checkout.",
  },
  {
    icon: Smartphone,
    title: "Open the mobile app",
    body: "Sign in to watch all 30 lessons, any time, on your phone or tablet.",
  },
];

export default function Success() {
  useEffect(() => {
    // NOTE: unchanged from the previous version. This fires on every visit to
    // /success, not only after a confirmed payment. See README "Open questions".
    const fbWindow = window as unknown as {
      fbq?: (event: string, action: string, data?: Record<string, unknown>) => void;
    };
    fbWindow.fbq?.("track", "Purchase", { value: 999.0, currency: "INR" });
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="border-b border-line/70">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="Devine Digital Academy home">
            <Wordmark />
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" /> Home
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center py-12 md:py-20">
        <Container className="max-w-xl">
          <div className="card soft-shadow p-8 sm:p-10">
            <span className="grid size-14 place-items-center rounded-full bg-accent text-on-accent">
              <CircleCheck size={28} strokeWidth={2} aria-hidden="true" />
            </span>
            <p className="mt-6 text-sm font-semibold text-accent-text">Payment successful</p>
            <h1 className="mt-2 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
              Welcome to Devine Digital Academy
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              Thank you for enrolling. Here is how to start your first lesson.
            </p>

            <ol className="mt-8 grid gap-5">
              {STEPS.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-accent-text">
                    <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 border-t border-line pt-6 text-sm text-ink-2">
              Need help or did not get the email? Write to{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-accent-text underline-offset-4 hover:underline">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
        </Container>
      </main>
    </div>
  );
}
