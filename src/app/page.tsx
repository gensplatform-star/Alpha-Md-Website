import dynamic from "next/dynamic";
import Header from "@/components/Header";
import HeroSegmentation from "@/components/HeroSegmentation";
import StatsBar from "@/components/StatsBar";
import AudienceBenefits from "@/components/AudienceBenefits";
import SectionBridge from "@/components/SectionBridge";
import Footer from "@/components/Footer";

// Below-fold, animation-heavy components — code-split into separate JS chunks
// so they don't block initial parse. Static HTML is still pre-rendered at build time.
const MissionStatement = dynamic(() => import("@/components/MissionStatement"));
const Pillars = dynamic(() => import("@/components/Pillars"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const FinalCTA = dynamic(() => import("@/components/FinalCTA"));

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <HeroSegmentation />
        <MissionStatement />
        <SectionBridge from="#0F4C5C" to="#ffffff" />
        <StatsBar />
        <Pillars />
        <AudienceBenefits />
        <SectionBridge from="#0F4C5C" to="#F8F9FA" />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
