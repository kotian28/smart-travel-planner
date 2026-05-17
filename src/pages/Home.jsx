import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DestinationsSection from "../components/DestinationsSection";
import OffersSection from "../components/OffersSection";
import CategoriesSection from "../components/CategoriesSection";
import StatsSection from "../components/StatsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <DestinationsSection />
      <OffersSection />
      <CategoriesSection />
      <StatsSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default Home;