import Header from "../components/Home/Header";
import HeroSection from "../components/Home/HeroSection";
import HighlightsSection from "../components/Home/HighlightsSection";
import IngredientsSection from "../components/Home/IngredientsSection";
import ImpactSection from "../components/Home/ImpactSection";
import GallerySection from "../components/Home/GallerySection";
import CTASection from "../components/Home/CTASection";
import Footer from "../components/Home/Footer";
import FloatingButtons from "../components/Home/FloatingButtons";

const Home = () => {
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

export default Home;
