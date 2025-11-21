import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Video from "@/components/Video";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Summetra – Digital Solutions",
    template: "%s | Summetra",
  },
  description:
    "Summetra turns ideas into working tech. We design and build fast, reliable websites, web apps, mobile apps, dashboards, and integrations—plus UI/UX, maintenance, and consulting. Based in Beirut, serving clients in Lebanon and abroad.",
  keywords: [
    "Summetra",
    "web development",
    "mobile apps",
    "Next.js",
    "React",
    "UI/UX",
    "dashboards",
    "consulting",
    "Lebanon",
    "Beirut",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Summetra – Digital Solutions",
    description:
      "We design and ship modern websites, apps, dashboards, and integrations. Elevating ideas to the Peak of Tech.",
    url: "https://www.summetra.com",
    siteName: "Summetra",
    locale: "en",
    type: "website",
    // images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Summetra" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Summetra – Digital Solutions",
    description:
      "We design and ship modern websites, apps, dashboards, and integrations.",
    // images: ["/images/og.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <AboutSectionOne />
      <AboutSectionTwo />
      <Video />
      <Contact />
    </>
  );
}
