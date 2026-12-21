import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import LandingRevealObserver from "@/components/landing/LandingRevealObserver";
import LandingHero from "@/components/landing/LandingHero";
import LandingClientsAndGuide from "@/components/landing/LandingClientsAndGuide";
import LandingProblemAndServices from "@/components/landing/LandingProblemAndServices";
import LandingNexativProducts from "@/components/landing/LandingNexativProducts";
import LandingIndustriesAndCopilot from "@/components/landing/LandingIndustriesAndCopilot";
import LandingWhyAndProcess from "@/components/landing/LandingWhyAndProcess";
import LandingStoriesAndInsights from "@/components/landing/LandingStoriesAndInsights";
import LandingFaqAndContact from "@/components/landing/LandingFaqAndContact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#040b1d]">
      <Header />

      <LandingRevealObserver>
        <LandingHero />
        <LandingClientsAndGuide />
        <LandingProblemAndServices />
        <LandingNexativProducts />
        <LandingIndustriesAndCopilot />
        <LandingWhyAndProcess />
        <LandingStoriesAndInsights />
        <LandingFaqAndContact />
      </LandingRevealObserver>

      <Footer />
    </div>
  );
}
