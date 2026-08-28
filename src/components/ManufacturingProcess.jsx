import React from "react";
import { manufacturingSteps } from "../constants/data";
import { useTheme } from "../context/ThemeContext";
import {
  FileText,
  PenTool,
  Cpu,
  Zap,
  CheckCircle2,
  PackageCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  FileText: FileText,
  PenTool: PenTool,
  Cpu: Cpu,
  Zap: Zap,
  CheckCircle2: CheckCircle2,
  PackageCheck: PackageCheck,
};

export const ManufacturingProcess = () => {
  const { isDark } = useTheme();

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="process"
      className={`py-16 lg:py-24 relative border-y transition-colors ${
        isDark
          ? "bg-neutral-950/60 border-neutral-800/80"
          : "bg-stone-50/70 border-stone-200"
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
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Custom Manufacturing Workflow
          </div>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold mb-4 tracking-tight ${
              isDark ? "text-neutral-100" : "text-stone-900"
            }`}
          >
            Your Design.{" "}
            <span
              className={`bg-clip-text text-transparent ${
                isDark
                  ? "bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500"
                  : "bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-700"
              }`}
            >
              Our Craftsmanship.
            </span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-neutral-300" : "text-stone-700"}`}>
            From school badges and institutional name plates to custom brass artwork and engraved mementos, we manufacture and engrave products according to your requirements.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative">
          {manufacturingSteps.map((step, index) => {
            const IconComponent = iconMap[step.iconName] || Sparkles;
            return (
              <div
                key={step.stepNumber}
                className={`group relative rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                  isDark
                    ? "bg-neutral-900/70 border border-neutral-800 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-950/20"
                    : "bg-white border border-stone-200 hover:border-amber-400 shadow-sm hover:shadow-md"
                }`}
              >
                {/* Step Header */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-950/40 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-2xl font-serif font-black transition-colors ${
                        isDark
                          ? "text-neutral-600 group-hover:text-amber-400/80"
                          : "text-stone-300 group-hover:text-amber-600"
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-bold mb-2 transition-colors ${
                      isDark
                        ? "text-neutral-100 group-hover:text-amber-300"
                        : "text-stone-900 group-hover:text-amber-800"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-neutral-400" : "text-stone-600"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Micro Progress Track */}
                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between text-[11px] font-medium ${
                    isDark ? "border-neutral-800/80 text-neutral-500" : "border-stone-100 text-stone-400"
                  }`}
                >
                  <span>Stage {index + 1} of 6</span>
                  <span className="text-amber-500 font-semibold">Crafted in Kolkata</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Workflow CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 font-bold text-sm shadow-lg shadow-amber-950/30 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span>Start Your Custom Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingProcess;
