import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import { ProbeCursor } from "@/components/ui/ProbeCursor";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { BreachDrill } from "@/components/ui/BreachDrill";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Apurvaansh Sharma builds security for systems that act on their own: runtime guards for AI agents, ML honeypot detection, and segmented hybrid-cloud networks. B.Tech CSE (Cyber Security & Digital Forensics), UPES.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Apurvaansh Sharma, security engineer in training",
    template: "%s | Apurvaansh Sharma",
  },
  description,
  applicationName: "Apurvaansh Sharma",
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  keywords: [
    "Apurvaansh Sharma",
    "cybersecurity",
    "AI security",
    "AI agent security",
    "honeypot detection",
    "digital forensics",
    "UPES",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Apurvaansh Sharma",
    title: "Apurvaansh Sharma, security engineer in training",
    description,
    firstName: profile.firstName,
    lastName: profile.lastName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apurvaansh Sharma, security engineer in training",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0f0f12",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Cybersecurity undergraduate",
  description: profile.summary,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Petroleum and Energy Studies (UPES)",
  },
  knowsAbout: [
    "AI agent security",
    "Threat detection",
    "Honeypots",
    "Network segmentation",
    "Zero Trust",
    "Machine learning",
  ],
  sameAs: [profile.linkedin, profile.github],
};

// Runs before first paint: apply a saved motion opt-in, and play the boot sweep once per browser session.
const bootScript = `try{if(localStorage.getItem('as-motion')==='full')document.documentElement.classList.add('motion-full')}catch(e){}try{var s=sessionStorage;if(s.getItem('as-booted')){document.documentElement.classList.add('booted')}else{s.setItem('as-booted','1')}}catch(e){document.documentElement.classList.add('no-boot')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-4 focus:py-2 focus:text-void"
        >
          Skip to content
        </a>

        <div className="atmosphere" aria-hidden="true" />
        <div className="guides" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span className="hidden lg:block" />
          <span className="hidden lg:block" />
        </div>

        <div className="relative z-10">{children}</div>

        <ProbeCursor />
        <RevealObserver />
        <BreachDrill />

        <div className="boot" aria-hidden="true">
          <div className="boot__line" />
          <p className="boot__label">probing apurvaansh.sharma</p>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
