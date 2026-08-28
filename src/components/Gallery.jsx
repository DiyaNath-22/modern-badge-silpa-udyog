import React, { useState } from "react";
import { galleryItems, galleryCategories } from "../constants/data";
import ProductGraphic from "./ProductGraphic";
import { Eye, X, Sparkles, ArrowRight } from "lucide-react";

export const Gallery = ({ onSelectProduct }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const handleEnquireFromModal = (item) => {
    if (onSelectProduct) {
      onSelectProduct(item.title);
    }
    setSelectedItem(null);
    const el = document.getElementById("contact");
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="gallery" className="py-16 lg:py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Visual Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-neutral-100 mb-4 tracking-tight">
            Our Craftsmanship
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            A glimpse into our manufactured badges, engraved plates, metal letters, and brass art.
          </p>

          {/* Categories Bar */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-amber-500 text-neutral-950 shadow-md shadow-amber-950/40"
                    : "bg-neutral-900/80 text-neutral-300 hover:text-amber-300 border border-neutral-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-950/20"
            >
              {/* Image / Graphic */}
              <div className="relative bg-neutral-950 overflow-hidden">
                <ProductGraphic type={item.svgType} className="w-full h-44" />
                {/* Hover overlay icon */}
                <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-amber-300 backdrop-blur-[2px]">
                  <Eye className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Inspect Detail</span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    {item.category}
                  </span>
                  <span className="text-[10px] text-neutral-400 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
                    {item.material}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-neutral-200 group-hover:text-amber-300 transition-colors line-clamp-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Modal / Preview Dialog */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative w-full max-w-xl bg-neutral-950 border border-amber-500/40 rounded-2xl p-6 shadow-2xl animate-fadeIn">
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-lg bg-neutral-900 hover:bg-neutral-800"
              >
                <X size={20} />
              </button>

              <div className="mb-4">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {selectedItem.category} • {selectedItem.material}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-neutral-100 mt-1">
                  {selectedItem.title}
                </h3>
              </div>

              <div className="rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 my-4">
                <ProductGraphic type={selectedItem.svgType} className="w-full h-64" />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-4 border-t border-neutral-800">
                <div className="text-xs text-neutral-400">
                  <span>Custom engraving and batch sizing available on request.</span>
                </div>
                <button
                  onClick={() => handleEnquireFromModal(selectedItem)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-neutral-950 font-bold text-sm shadow-md flex items-center justify-center gap-2"
                >
                  <span>Enquire This Item</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
