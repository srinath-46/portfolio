import type { Metadata } from "next";
import { Anton, Caveat_Brush, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const caveatBrush = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caveat-brush",
  display: "swap",
});

const SITE_URL = "https://lsrinath46.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Srinath L — Cybersecurity, AI/ML & Full Stack Developer",
    template: "%s | Srinath L",
  },
  description:
    "Official portfolio of Srinath L, Computer Science & Engineering student at Agni College of Technology, Chennai. Building AI/ML systems, cybersecurity telemetry pipelines, IoT wearables, and full-stack web applications.",
  keywords: [
    "Srinath L",
    "Srinath L portfolio",
    "Srinath L Chennai",
    "Srinath L Agni College of Technology",
    "Cybersecurity Developer",
    "AI ML Developer",
    "Full Stack Developer",
    "SentinelIQ",
    "AURA wearable",
    "SmartStack",
  ],
  authors: [{ name: "Srinath L", url: SITE_URL }],
  creator: "Srinath L",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Srinath L — Portfolio",
    title: "Srinath L — Cybersecurity, AI/ML & Full Stack Developer",
    description:
      "Official portfolio of Srinath L. Explore projects in Cybersecurity (SentinelIQ), AI/ML, IoT (AURA), and Full Stack Development.",
    firstName: "Srinath",
    lastName: "L",
    username: "srinath-46",
    images: [
      {
        url: "/images/headshot.png",
        width: 800,
        height: 800,
        alt: "Srinath L — Cybersecurity, AI/ML & Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Srinath L — Cybersecurity, AI/ML & Full Stack Developer",
    description:
      "Official portfolio of Srinath L. Building intelligent security systems, AI/ML models, and full-stack web applications.",
    images: ["/images/headshot.png"],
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
};

const BUILD_MODE_INIT_SCRIPT = `(function(){try{var p=new URLSearchParams(window.location.search);var q=p.get('agents');var s=localStorage.getItem('portfolio_agents');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var on=q==='on'?true:q==='off'?false:s==='on'?true:s==='off'?false:!r;if(on){document.documentElement.classList.add('build-mode');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${geistSans.variable} ${geistMono.variable} ${caveatBrush.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BUILD_MODE_INIT_SCRIPT }} />
      </head>
      <body className="bg-[#09090b] text-zinc-100 antialiased selection:bg-[#ff3b2f] selection:text-white">
        {children}
      </body>
    </html>
  );
}
