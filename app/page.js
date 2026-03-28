import Hero from "@/components/Hero";
import ShowcaseSection from "@/components/ShowcaseSection";
import TrendingNow from "@/components/TrendingNow";
import ProductShowcase from "@/components/ProductShowcase";
import PerformanceText from "@/components/PerformanceText";
import Footer from "@/components/Footer";
import HoodieReveal from "@/components/Reveal";
import AzukiSection, { ShirtReveal } from "@/components/ShirtReveal";
import Lookbook from "@/components/Lookbook";
import Specs from "@/components/Specs";
import Lookbook1 from "@/components/Checkout";
import AzukiCarousel from "@/components/Carousel";

export const metadata = {
  title: "Azenji • Premium Hoodies & T-Shirts",
  description:
    "Discover Azenji premium hoodies, t-shirts, and minimalist streetwear. High-quality fabric, luxury basics, and timeless design.",
  keywords: [
    "premium hoodies",
    "premium t-shirts",
    "streetwear",
    "minimal clothing",
    "luxury basics",
    "Azenji",
  ],
};

export default function Home() {
  return (
    <main className="overflow-hidden">
      <h1 className="visually-hidden sr-only">
        Premium Hoodies & T-Shirts by Azenji
      </h1>

      <p className="text-gray-600 max-w-xl mb-12 visually-hidden sr-only">
        Explore minimalist streetwear designed for comfort and style. 
        High-quality hoodies, t-shirts, and everyday essentials.
      </p>
      <Hero />
      <AzukiCarousel />
      <HoodieReveal />
      <AzukiSection />
      <Specs />
      <ShowcaseSection />
      <Footer />
    </main>
  );
}
