import Navbar from "./components/Navbar";
import FloatingActions from "./components/FloatingActions";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import FeaturesGrid from "./components/FeaturesGrid";
import MenuSection from "./components/MenuSection";
import GallerySection from "./components/GallerySection";
import TestimonialsSection from "./components/TestimonialsSection";
import ReservationSection from "./components/ReservationSection";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#121414] text-[#e2e2e2]">
      {/* Navigation */}
      <Navbar />

      {/* Floating contact actions */}
      <FloatingActions />

      {/* Page Sections */}
      <HeroSection />
      <AboutSection />
      <FeaturesGrid />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <ReservationSection />
      <Footer />
    </main>
  );
}
