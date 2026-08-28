import React, { useState } from "react";
import { useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrustSection from "./components/TrustSection";
import ProductsSection from "./components/ProductsSection";
import ManufacturingProcess from "./components/ManufacturingProcess";
import ServicesSection from "./components/ServicesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import AboutSection from "./components/AboutSection";
import LocationSection from "./components/LocationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export function App() {
  const [selectedProduct, setSelectedProduct] = useState("");
  const { isDark } = useTheme();

  const handleSelectProduct = (productName) => {
    setSelectedProduct(productName);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-amber-500 selection:text-neutral-950 ${
        isDark ? "bg-neutral-950 text-neutral-100" : "bg-stone-100 text-stone-900"
      }`}
    >
      {/* Sticky Header Navigation with Theme Toggle */}
      <Navbar />

      {/* Hero Showcase */}
      <main>
        <HeroSection onSelectProduct={handleSelectProduct} />

        {/* Business Highlights Strip */}
        <TrustSection />

        {/* Products Catalog (9 Products) */}
        <ProductsSection onSelectProduct={handleSelectProduct} />

        {/* Custom Manufacturing Workflow (6 Steps) */}
        <ManufacturingProcess />

        {/* Specialized Services / Expertise (8 Cards) */}
        <ServicesSection />

        {/* Authentic Strengths */}
        <WhyChooseUs />

        {/* Craftsmanship Portfolio / Gallery */}
        <Gallery onSelectProduct={handleSelectProduct} />

        {/* Company Background & About */}
        <AboutSection />

        {/* Physical Workshop Location & Maps */}
        <LocationSection />

        {/* Get a Quote / Enquiry Form */}
        <ContactSection selectedProductName={selectedProduct} />
      </main>

      {/* Comprehensive Footer */}
      <Footer onSelectProduct={handleSelectProduct} />

      {/* Floating Quick Action Contacts (WhatsApp & Phone) */}
      <FloatingActions />
    </div>
  );
}

export default App;
