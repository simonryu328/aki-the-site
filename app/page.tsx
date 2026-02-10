import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import StorySection from "@/components/StorySection";
import CTASection from "@/components/CTASection";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FloatingArtworkTop, FloatingArtworkBottom } from "@/components/FloatingArtwork";
import Starfield from "@/components/Starfield";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Starfield />
      <Navigation />
      <FloatingArtworkTop />
      <FloatingArtworkBottom />
      <div className="relative z-10">
        <HeroSection />
      <FeaturesSection />
      <StorySection />
      <CTASection />
      <Footer />
      </div>
    </main>
  );
}
