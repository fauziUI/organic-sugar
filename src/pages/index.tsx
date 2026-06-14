import { Geist, Geist_Mono } from "next/font/google";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import SugarTypesSection from "@/components/SugarTypeSection";
import PackagingSection from "@/components/PackagingSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ProductSpecificationSection from "@/components/ProductSpecificationSection";
import FarmToMarketSection from "@/components/FarmToMarketSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-white w-full h-full text-black min-h-screen flex flex-col justify-between scroll-auto">
      <Navbar />
      <HeroSection />
      <SugarTypesSection />
      <PackagingSection />
      <WhyChooseUsSection />
      <ProductSpecificationSection />
      <FarmToMarketSection />
      <FaqSection />
      <Footer />
    </div>
  );
}
