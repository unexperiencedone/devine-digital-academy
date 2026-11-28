import { Mail, MapPin, Phone } from "lucide-react";
import { Container, Wordmark } from "../ui";
import { INSTITUTE, SUPPORT_EMAIL } from "@/lib/content";

const FOOTER_LINKS = [
  { href: "#curriculum", label: "Curriculum" },
  { href: "#mentor", label: "Mentor" },
  { href: "#certificate", label: "Certificate" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line pb-24 pt-10 md:pb-10 md:pt-14">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-14">
          <div>
            <Wordmark />
            <ul className="mt-4 grid gap-3 text-[15px] text-ink-2">
              <li>
                <a href={`tel:${INSTITUTE.phone}`} className="flex items-center gap-2.5 hover:text-ink">
                  <Phone size={16} strokeWidth={1.75} className="shrink-0 text-accent-text" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Call </span>
                    <span className="font-mono tabular-nums">{INSTITUTE.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center gap-2.5 break-all hover:text-ink">
                  <Mail size={16} strokeWidth={1.75} className="shrink-0 text-accent-text" aria-hidden="true" />
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-accent-text" aria-hidden="true" />
                <address className="not-italic leading-relaxed">{INSTITUTE.address}</address>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="md:justify-self-end">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-[15px] text-ink-2 md:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-ink-2">
          © {new Date().getFullYear()} Devine Digital Academy · {INSTITUTE.iso} certified institute
        </p>
      </Container>
    </footer>
  );
}
