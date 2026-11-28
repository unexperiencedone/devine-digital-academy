import Link from "next/link";
import { Container, Wordmark } from "../ui";
import { EnrollButton } from "../enroll";

const LINKS = [
  { href: "#curriculum", label: "Curriculum" },
  { href: "#mentor", label: "Mentor" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Devine Digital Academy home">
          <Wordmark priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <EnrollButton size="sm" className="hidden sm:inline-flex" />
      </Container>
    </header>
  );
}
