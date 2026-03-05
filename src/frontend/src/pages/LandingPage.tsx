import { useRef } from "react";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import ProductsSection from "../components/ProductsSection";
import ServicesSection from "../components/ServicesSection";

export default function LandingPage() {
  const aboutRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        onAbout={() => scrollTo(aboutRef)}
        onServices={() => scrollTo(servicesRef)}
        onProducts={() => scrollTo(productsRef)}
        onContact={() => scrollTo(contactRef)}
      />
      <HeroSection onQuote={() => scrollTo(contactRef)} />
      <AboutSection ref={aboutRef} />
      <ServicesSection ref={servicesRef} />
      <ProductsSection ref={productsRef} />
      <ContactSection ref={contactRef} />
      <Footer onContact={() => scrollTo(contactRef)} />
    </div>
  );
}
