import React from "react";
import { services } from "../constants/data";
import { useTheme } from "../context/ThemeContext";
import {
  Factory,
  Layers,
  Flame,
  CreditCard,
  Award,
  Type,
  Building2,
  Trophy,
  Sparkles,
} from "lucide-react";

const iconMap = {
  Factory: Factory,
  Layers: Layers,
  Flame: Flame,
  CreditCard: CreditCard,
  Award: Award,
  Type: Type,
  Building2: Building2,
  Trophy: Trophy,
};

export const ServicesSection = () => {
  const { isDark } = useTheme();

  return (
    <section id="services" className="py-16 lg:py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border mb-3 ${
              isDark
                ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                : "bg-amber-100 text-amber-900 border-amber-300"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Specialized Capabilities
          </div>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold mb-4 tracking-tight ${
              isDark ? "text-neutral-100" : "text-stone-900"
            }`}
          >
            Our Expertise
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? "text-neutral-400" : "text-stone-600"}`}>
            Comprehensive manufacturing and precision engraving solutions tailored to your exact specifications.
          </p>
        </div>

        {/* 8 Expertise Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((srv) => {
            const IconComponent = iconMap[srv.iconName] || Sparkles;
            return (
              <div
                key={srv.id}
                className={`group rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                  isDark
                    ? "bg-neutral-900/60 hover:bg-neutral-900/90 border border-neutral-800 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-950/20"
                    : "bg-white border border-stone-200 hover:border-amber-400 shadow-sm hover:shadow-md text-stone-900"
                }`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center text-amber-500 mb-5 group-hover:scale-110 transition-all duration-300 ${
                      isDark
                        ? "bg-neutral-950 border-amber-500/30 group-hover:bg-amber-950/40"
                        : "bg-amber-50 border-amber-300 group-hover:bg-amber-100"
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3
                    className={`text-lg font-bold mb-2.5 transition-colors ${
                      isDark
                        ? "text-neutral-100 group-hover:text-amber-300"
                        : "text-stone-900 group-hover:text-amber-800"
                    }`}
                  >
                    {srv.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-neutral-400" : "text-stone-600"
                    }`}
                  >
                    {srv.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-3 border-t flex items-center text-[11px] font-semibold text-amber-500 ${
                    isDark ? "border-neutral-800/80" : "border-stone-100"
                  }`}
                >
                  <span>Factory Precision Guarantee</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
