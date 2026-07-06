import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import AboutHero from "@/components/about/AboutHero";
import Footer from "@/components/Footer";

// Below-fold sections — code-split, still pre-rendered to static HTML
const StoryChapters = dynamic(() => import("@/components/about/StoryChapters"));
const QuoteBand = dynamic(() => import("@/components/about/QuoteBand"));
const FoundersTeam = dynamic(() => import("@/components/about/FoundersTeam"));
const AboutCTA = dynamic(() => import("@/components/about/AboutCTA"));

export const metadata: Metadata = {
  title: "About Us — Our Story",
  description:
    "Alpha MD was born from a shared vision to revolutionise healthcare through data, research, and human-centred innovation. Meet the founders and the team behind AMDHA, ARHA, and DPDP Verified.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Alpha MD — Our Story",
    description:
      "From advisory work to building AMDHA, ARHA, and DPDP Verified — the story of Alpha MD's mission to make health data work safely for everyone.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-grow pt-20">
        <AboutHero />
        <StoryChapters />
        <QuoteBand />
        <FoundersTeam />
        <AboutCTA />
      </main>
      <Footer />
    </>
  );
}
