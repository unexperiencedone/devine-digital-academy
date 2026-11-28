import { EnrollProvider } from "@/components/enroll";
import { MobileDock } from "@/components/mobile-dock";
import { SiteHeader } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { AdChallenge } from "@/components/sections/ad-challenge";
import { Curriculum } from "@/components/sections/curriculum";
import { Mentor } from "@/components/sections/mentor";
import { Reviews } from "@/components/sections/reviews";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Certificate } from "@/components/sections/certificate";
import { HowItWorks } from "@/components/sections/how-it-works";
import { SiteFooter } from "@/components/sections/closing";

// Phone budget was 7 screens at 390x844; the client asked for more content, so the
// trust strip, toolkit, certificate and steps were added. Re-measure after changes.
// ProofVideos (components/sections/proof-videos.tsx) is unmounted until the client
// supplies working YouTube IDs; all three current IDs return 404.

export default function Home() {
  return (
    <EnrollProvider>
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <AdChallenge />
        <Curriculum />
        <Mentor />
        <Certificate />
        <Reviews />
        <HowItWorks />
        <Pricing />
        <Faq />
      </main>
      <SiteFooter />
      <MobileDock />
    </EnrollProvider>
  );
}
