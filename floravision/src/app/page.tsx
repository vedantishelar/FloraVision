import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrendyPlants from "@/components/TrendyPlants";
import TopSellingPlants from "@/components/TopSellingPlants";
import CustomerReviews from "@/components/CustomerReviews";
import BestO2 from "@/components/BestO2";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#0d1a0d", minHeight: "100vh" }}>
      <Navbar />
      <HeroSection />
      <TrendyPlants />
      <TopSellingPlants />
      <CustomerReviews />
      <BestO2 />
      <Footer />
    </main>
  );
}