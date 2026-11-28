import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { jsonLd } from "./jsonld";
import "./globals.css";

const heading = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Tabular numbers for prices and campaign metrics.
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1022" },
  ],
};

export const metadata: Metadata = {
  title: "Devine Digital Academy — Master Digital Marketing & Work From Home for ₹999",
  description: "Learn Facebook Ads, Google Ads, Client Acquisition, and Freelancing in Hindi for just ₹999. 100% practical, video-based training by Mr. Vivek Maurya with 12+ years of experience.",
  applicationName: "Devine Digital Academy",
  authors: [{ name: "Mr. Vivek Maurya", url: "https://devinedigitalacademy.co.in" }],
  creator: "Mr. Vivek Maurya",
  publisher: "Devine Digital Academy",
  // Icons come from app/favicon.ico, app/icon.png and app/apple-icon.png (file conventions).
  keywords: [
    "Digital Marketing Course",
    "Learn Digital Marketing Hindi",
    "Work From Home Jobs",
    "Earn Money From Home",
    "Facebook Ads Course",
    "Instagram Ads Training",
    "Google Ads Course Hindi",
    "Freelancing Course India",
    "Vivek Maurya",
    "Devine Digital Academy",
    "Affordable Marketing Training",
    "Lead Generation Course",
    "Become Freelancer India"
  ],
  alternates: {
    canonical: "https://devinedigitalacademy.co.in",
  },
  openGraph: {
    title: "Master Digital Marketing & Start Freelancing for just ₹999",
    description: "Learn practical lead generation, client closing, and Facebook/Google Ads setup. 30 detailed video lessons in Hindi by Mr. Vivek Maurya. Get certified and work from home.",
    url: "https://devinedigitalacademy.co.in",
    siteName: "Devine Digital Academy",
    images: [
      {
        url: "https://devinedigitalacademy.co.in/devine_og_banner.png",
        width: 1200,
        height: 630,
        alt: "Devine Digital Academy — Master Digital Marketing & Freelancing",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Digital Marketing for just ₹999 | Devine Digital Academy",
    description: "High-income skills (Facebook Ads, Google Ads, Lead Gen) taught by Mr. Vivek Maurya. 30 lessons, Hindi medium. Start your freelancing career today.",
    images: ["https://devinedigitalacademy.co.in/devine_og_banner.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-placeholder",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            (function() {
              // 1. Define the stub immediately so fbq is defined right away
              if (!window.fbq) {
                var n = window.fbq = function() {
                  n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
                };
                if (!window._fbq) window._fbq = n;
                n.push = n;
                n.loaded = true;
                n.version = '2.0';
                n.queue = [];
              }
              
              var fbScriptLoaded = false;
              function loadFbScript() {
                if (fbScriptLoaded) return;
                fbScriptLoaded = true;
                
                // Clean up event listeners
                window.removeEventListener('scroll', loadFbScript);
                window.removeEventListener('click', loadFbScript);
                window.removeEventListener('touchstart', loadFbScript);
                window.removeEventListener('mousemove', loadFbScript);
                
                // Load the external script
                var t = document.createElement('script');
                t.async = true;
                t.src = 'https://connect.facebook.net/en_US/fbevents.js';
                var s = document.getElementsByTagName('script')[0];
                s.parentNode.insertBefore(t, s);
              }
              
              // 2. Queue the initialization events immediately
              fbq('init', '1951169009066747');
              fbq('track', 'PageView');
              
              // 3. Set up listeners for user interaction to trigger loading fbevents.js
              window.addEventListener('scroll', loadFbScript, { passive: true });
              window.addEventListener('click', loadFbScript, { passive: true });
              window.addEventListener('touchstart', loadFbScript, { passive: true });
              window.addEventListener('mousemove', loadFbScript, { passive: true });
              
              // Fallback timeout to initialize after 4 seconds if no interaction
              setTimeout(loadFbScript, 4000);
            })();
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1951169009066747&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
