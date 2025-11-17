import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Benefits from "@/components/Benefits";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import Articles from "@/components/Articles";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Benefits />
      <Products />
      <Testimonials />
      <Articles />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
