import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HighlightsSection from "@/components/HighlightsSection";
import IngredientsSection from "@/components/IngredientsSection";
import ImpactSection from "@/components/ImpactSection";
import GallerySection from "@/components/GallerySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <HighlightsSection />
      <IngredientsSection />
      <ImpactSection />
      <GallerySection />
      <CTASection />
      <Footer />
      <FloatingButtons />
    </main>
  );
};

export default Index;
