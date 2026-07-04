import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import WhyUnmatched from "@/components/sections/WhyUnmatched";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import MotionProvider from "@/components/providers/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <main className="min-h-screen bg-[#080809]">
        <Navigation />
        <Hero />
        <Services />
        <Process />
        <WhyUnmatched />
        <Pricing />
        <CTA />
        <Footer />
      </main>
    </MotionProvider>
  );
}
