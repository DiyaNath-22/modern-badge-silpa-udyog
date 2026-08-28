import React from "react";
import { Hammer, Sparkles, ShieldCheck, Boxes } from "lucide-react";
import { trustHighlights } from "../constants/data";
import { useTheme } from "../context/ThemeContext";

const iconMap = {
  Hammer: Hammer,
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck,
  Boxes: Boxes,
};

export const TrustSection = () => {
  const { isDark } = useTheme();

  return (
    <section className="relative z-10 -mt-4 mb-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div
          className={`border rounded-2xl p-5 sm:p-8 backdrop-blur-md shadow-xl transition-colors ${
            isDark
              ? "bg-neutral-900/90 border-amber-500/30 shadow-black/40 text-neutral-100"
              : "bg-white/95 border-amber-200 shadow-stone-300/50 text-stone-900"
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {trustHighlights.map((item) => {
              const IconComponent = iconMap[item.iconName] || Sparkles;
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-3.5 sm:gap-4 p-3 sm:p-0 rounded-xl transition-colors ${
                    isDark
                      ? "bg-neutral-950/40 sm:bg-transparent border border-neutral-800/60 sm:border-0"
                      : "bg-stone-50 sm:bg-transparent border border-stone-200/80 sm:border-0"
                  }`}
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-950/40 border border-amber-500/30 flex items-center justify-center flex-shrink-0 text-amber-500">
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold mb-1">
                      {item.title}
                    </h2>
                    <p
                      className={`text-xs leading-relaxed ${
                        isDark ? "text-neutral-400" : "text-stone-600"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
