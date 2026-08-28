import React from "react";
import ProductGraphic from "./ProductGraphic";
import { useTheme } from "../context/ThemeContext";
import { ArrowRight, Check } from "lucide-react";

export const ProductCard = ({ product, onEnquire }) => {
  const { isDark } = useTheme();

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
        isDark
          ? "bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-950/20"
          : "bg-white border border-stone-200 hover:border-amber-400 shadow-md hover:shadow-xl shadow-stone-200/60"
      }`}
    >
      {/* Product Image / Graphic */}
      <div className="relative overflow-hidden bg-neutral-950">
        <ProductGraphic type={product.svgType} className="w-full h-48 sm:h-52" />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-md bg-neutral-950/80 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
            {product.badgeType}
          </span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3
            className={`text-xl font-bold font-serif transition-colors mb-2 ${
              isDark
                ? "text-neutral-100 group-hover:text-amber-300"
                : "text-stone-900 group-hover:text-amber-700"
            }`}
          >
            {product.name}
          </h3>
          <p
            className={`text-sm mb-4 leading-relaxed line-clamp-3 ${
              isDark ? "text-neutral-400" : "text-stone-600"
            }`}
          >
            {product.shortDescription}
          </p>

          {/* Key Feature bullet tags */}
          <div className="space-y-1.5 mb-6">
            {product.features.slice(0, 3).map((feat, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2 text-xs ${
                  isDark ? "text-neutral-300" : "text-stone-700"
                }`}
              >
                <Check className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Action */}
        <button
          onClick={() => onEnquire(product)}
          className={`w-full py-2.5 px-4 rounded-lg font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
            isDark
              ? "bg-neutral-950 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:via-yellow-500 group-hover:to-amber-600 border border-amber-500/30 group-hover:border-transparent text-amber-300 group-hover:text-neutral-950"
              : "bg-amber-50 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:via-yellow-500 group-hover:to-amber-600 border border-amber-300 text-amber-900 group-hover:text-neutral-950"
          }`}
        >
          <span>Enquire Now</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
