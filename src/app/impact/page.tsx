import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import ImpactHero from "@/components/impact/ImpactHero";
import Footer from "@/components/Footer";

// Below-fold sections: code-split, still pre-rendered to static HTML
const ImpactFilm = dynamic(() => import("@/components/impact/ImpactFilm"));
const HealthSustainability = dynamic(() => import("@/components/impact/HealthSustainability"));
const HeedIndia = dynamic(() => import("@/components/impact/HeedIndia"));
const ImpactCTA = dynamic(() => import("@/components/impact/ImpactCTA"));

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Alpha MD's impact beyond technology: health sustainability for individuals, communities, and the planet, and HEED India, our non-profit that has reached 150,000+ lives through rural health and sports programmes.",
  alternates: {
    canonical: "/impact",
  },
  openGraph: {
    title: "Alpha MD Impact",
    description:
      "Health sustainability and HEED India: 150,000+ lives impacted through rural health initiatives and 7,500+ children empowered through sports programmes.",
    url: "/impact",
  },
};

export default function ImpactPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-grow pt-20">
        <ImpactHero />
        <ImpactFilm />
        <HealthSustainability />
        <HeedIndia />
        <ImpactCTA />
      </main>
      <Footer />
    </>
  );
}
