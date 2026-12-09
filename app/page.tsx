import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import HeroSection from "@/components/home/HeroSection";
import LogoMarquee from "@/components/home/LogoMarquee";
import SolutionsBento from "@/components/home/SolutionsBento";
import SuiteTabs from "@/components/home/SuiteTabs";
import WhyAndProcess from "@/components/home/WhyAndProcess";
import TestimonialsAndInsights from "@/components/home/TestimonialsAndInsights";
import FaqAndContactSection from "@/components/home/FaqAndContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        <HeroSection />
        <LogoMarquee />
        <SolutionsBento />
        <SuiteTabs />
        <WhyAndProcess />
        <TestimonialsAndInsights />
        <FaqAndContactSection />
      </main>

      <Footer />
    </div>
  );
}
