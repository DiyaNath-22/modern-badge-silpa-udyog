import React from "react";
import { whyChooseUs } from "../constants/data";
import { useTheme } from "../context/ThemeContext";
import {
  Wrench,
  Compass,
  Target,
  Sparkles,
  Layers,
  UserCheck,
  ShieldCheck,
  MapPin,
  CheckCircle,
} from "lucide-react";

const iconMap = {
  Wrench: Wrench,
  Compass: Compass,
  Target: Target,
  Sparkles: Sparkles,
  Layers: Layers,
  UserCheck: UserCheck,
  ShieldCheck: ShieldCheck,
  MapPin: MapPin,
};

export const WhyChooseUs = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="why-us"
      className={`py-16 lg:py-24 relative border-t transition-colors ${
        isDark
          ? "bg-neutral-950/80 border-neutral-800/80"
          : "bg-stone-50/80 border-stone-200"
      }`}
    >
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
            <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
            Our Core Strengths
          </div>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold mb-4 tracking-tight ${
              isDark ? "text-neutral-100" : "text-stone-900"
            }`}
          >
            Why Choose MODERN BADGE SILPA UDYOG?
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-neutral-400" : "text-stone-600"}`}>
            Direct workshop manufacturing, authentic metal craftsmanship, and disciplined precision in Kolkata.
          </p>
        </div>

        {/* 8 Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {whyChooseUs.map((benefit) => {
            const IconComponent = iconMap[benefit.iconName] || CheckCircle;
            return (
              <div
                key={benefit.id}
                className={`group relative rounded-2xl p-5 sm:p-6 transition-all duration-300 ${
                  isDark
                    ? "bg-neutral-900/50 hover:bg-neutral-900/90 border border-neutral-800/80 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-950/20"
                    : "bg-white border border-stone-200 hover:border-amber-400 shadow-sm hover:shadow-md"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 mb-4 group-hover:scale-105 transition-transform duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3
                  className={`text-base font-bold mb-2 transition-colors ${
                    isDark
                      ? "text-neutral-100 group-hover:text-amber-300"
                      : "text-stone-900 group-hover:text-amber-800"
                  }`}
                >
                  {benefit.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? "text-neutral-400" : "text-stone-600"
                  }`}
                >
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
