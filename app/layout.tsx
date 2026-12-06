import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://donramith.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Don Ramith",
    title: "Don Ramith | Confidence & Charisma Coach",
    description: "Confident at work, but freeze around women? Skill beats looks. One-on-one mentorship with Ramith, online or in person.",
    images: [{ url: "/hero-don-beach-walk.webp", alt: "Ramith on the beach" }],
  },
  twitter: { card: "summary_large_image" },
  title: "Don Ramith | Confidence & Charisma Coach",
  description:
    "Confident at work, but freeze around women? Skill beats looks. One-on-one mentorship with Ramith, online or in person.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
