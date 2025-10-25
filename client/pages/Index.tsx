import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedDishes from "@/components/FeaturedDishes";
import Experience from "@/components/Experience";
import Chef from "@/components/Chef";
import Testimonials from "@/components/Testimonials";
import Locations from "@/components/Locations";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedDishes />
      <Experience />
      <Chef />
      <Testimonials />
      <Locations />
      <Footer />
    </div>
  );
}
