import React, { useState } from "react";
import { products } from "../constants/data";
import ProductCard from "./ProductCard";
import { useTheme } from "../context/ThemeContext";
import { Award, Sparkles } from "lucide-react";

export const ProductsSection = ({ onSelectProduct }) => {
  const { isDark } = useTheme();
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "School Badges", "Name Plates", "Metal Letters", "Mementos", "Brass Work", "Custom Work"];

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter((p) => p.category === activeFilter);

  const handleEnquire = (product) => {
    if (onSelectProduct) {
      onSelectProduct(product.name);
    }
    const el = document.getElementById("contact");
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="py-16 lg:py-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border mb-3 ${
              isDark
                ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                : "bg-amber-100 text-amber-900 border-amber-300"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Manufacturing Catalog
          </div>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold mb-4 tracking-tight ${
              isDark ? "text-neutral-100" : "text-stone-900"
            }`}
          >
            Our Products
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? "text-neutral-400" : "text-stone-600"}`}>
            Crafted for Schools, Institutions, Businesses & Special Occasions
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeFilter === cat
                    ? "bg-amber-500 text-neutral-950 shadow-md shadow-amber-950/40"
                    : isDark
                      ? "bg-neutral-900/90 text-neutral-300 hover:text-amber-300 border border-neutral-800"
                      : "bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-sm"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEnquire={handleEnquire}
            />
          ))}
        </div>

        {/* Custom Order Callout Bar */}
        <div
          className={`mt-10 sm:mt-12 p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left transition-colors ${
            isDark
              ? "bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border-amber-500/30"
              : "bg-gradient-to-r from-amber-50 via-white to-amber-50 border-amber-300 shadow-md"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 flex-shrink-0 hidden sm:flex">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`text-sm sm:text-base font-bold ${isDark ? "text-neutral-100" : "text-stone-900"}`}>
                Need custom dimensional letters, unique insignia or bespoke trophy designs?
              </h3>
              <p className={`text-xs mt-0.5 ${isDark ? "text-neutral-400" : "text-stone-600"}`}>
                We manufacture to your exact technical drawings, logos, and brass specifications.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleEnquire({ name: "Custom Manufacturing Requirement" })}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition-all duration-200 flex-shrink-0 shadow-sm"
          >
            Request Custom Spec
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
