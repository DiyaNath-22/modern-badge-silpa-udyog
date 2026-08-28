import React from "react";
import { BUSINESS_CONFIG } from "../config/business";
import ProductGraphic from "./ProductGraphic";
import { useTheme } from "../context/ThemeContext";
import { ArrowRight, MapPin, Award, ShieldCheck, Sparkles, Phone, MessageSquare } from "lucide-react";

export const HeroSection = ({ onSelectProduct }) => {
  const { isDark } = useTheme();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative pt-6 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      {/* Background Subtle Metallic Lighting Accents */}
      <div
        className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-3xl pointer-events-none -z-10 ${
          isDark
            ? "bg-gradient-to-tr from-amber-500/10 via-yellow-600/10 to-transparent"
            : "bg-gradient-to-tr from-amber-200/40 via-yellow-200/30 to-transparent"
        }`}
      />
      <div
        className={`absolute -top-24 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none -z-10 ${
          isDark ? "bg-amber-500/5" : "bg-amber-300/20"
        }`}
      />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Subtitle, Badges & Action CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Tag Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${
                  isDark
                    ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                    : "bg-amber-100 text-amber-900 border-amber-300"
                }`}
              >
                <Award className="w-3.5 h-3.5 text-amber-500" />
                {BUSINESS_CONFIG.subtitle}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                  isDark
                    ? "text-neutral-300 bg-neutral-900 border-neutral-800"
                    : "text-stone-700 bg-white border-stone-300 shadow-sm"
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                {BUSINESS_CONFIG.locationTag}
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1
              className={`text-3xl xs:text-4xl sm:text-5xl xl:text-6xl font-serif font-extrabold tracking-tight leading-[1.15] ${
                isDark ? "text-neutral-100" : "text-stone-900"
              }`}
            >
              Precision Crafted.{" "}
              <span
                className={`block mt-1 bg-clip-text text-transparent ${
                  isDark
                    ? "bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500"
                    : "bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-700"
                }`}
              >
                Professionally Engraved.
              </span>
            </h1>

            {/* Supporting Text */}
            <p
              className={`text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed ${
                isDark ? "text-neutral-300" : "text-stone-700"
              }`}
            >
              School Badges, Name Plates, Metal Letters, Cloth Badges, Mementos & Custom Engraving — Crafted with Precision in Kolkata.
            </p>

            {/* Key Value Badges */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full py-1 sm:py-2">
              <div
                className={`flex items-center gap-2 p-2.5 rounded-lg border ${
                  isDark
                    ? "bg-neutral-900/60 border-neutral-800/80 text-neutral-200"
                    : "bg-white border-stone-200 text-stone-800 shadow-sm"
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-medium">Factory Direct Precision</span>
              </div>
              <div
                className={`flex items-center gap-2 p-2.5 rounded-lg border ${
                  isDark
                    ? "bg-neutral-900/60 border-neutral-800/80 text-neutral-200"
                    : "bg-white border-stone-200 text-stone-800 shadow-sm"
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-medium">Custom Made to Order</span>
              </div>
              <div
                className={`flex items-center gap-2 p-2.5 rounded-lg border xs:col-span-2 sm:col-span-1 ${
                  isDark
                    ? "bg-neutral-900/60 border-neutral-800/80 text-neutral-200"
                    : "bg-white border-stone-200 text-stone-800 shadow-sm"
                }`}
              >
                <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-medium">Bulk & Institutional</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection("products")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 font-bold text-base shadow-lg shadow-amber-900/30 hover:shadow-amber-500/30 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.02] active:scale-95"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className={`w-full sm:w-auto px-7 py-3.5 rounded-lg font-semibold text-base border transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 ${
                  isDark
                    ? "bg-neutral-900 hover:bg-neutral-800 text-neutral-100 border-amber-500/40 hover:border-amber-400"
                    : "bg-white hover:bg-stone-50 text-stone-900 border-amber-400 shadow-sm"
                }`}
              >
                <span>Get a Quote</span>
              </button>
            </div>

            {/* Quick Contact Micro Row */}
            <div
              className={`pt-2 flex flex-wrap items-center gap-4 text-xs ${
                isDark ? "text-neutral-400" : "text-stone-600"
              }`}
            >
              <span className="opacity-60">Fast contact:</span>
              <a
                href={BUSINESS_CONFIG.phoneTel}
                className={`flex items-center gap-1.5 transition-colors ${
                  isDark ? "text-neutral-300 hover:text-amber-400" : "text-stone-800 hover:text-amber-700 font-semibold"
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>+91 99038 47918</span>
              </a>
              <span className="opacity-40">•</span>
              <a
                href={BUSINESS_CONFIG.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-500 font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Metal Craftsmanship Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow & Metallic Border Frame */}
              <div
                className={`absolute -inset-1 rounded-2xl blur-sm -z-10 ${
                  isDark
                    ? "bg-gradient-to-tr from-amber-500/30 via-yellow-600/20 to-amber-700/40"
                    : "bg-gradient-to-tr from-amber-300/50 via-yellow-400/30 to-amber-500/40"
                }`}
              />

              <div
                className={`relative border rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-sm overflow-hidden ${
                  isDark
                    ? "bg-neutral-950/90 border-amber-500/30 text-neutral-100"
                    : "bg-white/95 border-amber-300 text-stone-900 shadow-stone-300/60"
                }`}
              >
                {/* Header of Showcase Card */}
                <div
                  className={`flex items-center justify-between pb-4 border-b ${
                    isDark ? "border-neutral-800" : "border-stone-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span
                      className={`text-xs font-bold tracking-wider uppercase ${
                        isDark ? "text-amber-300" : "text-amber-800"
                      }`}
                    >
                      Manufacturing Showcase
                    </span>
                  </div>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded border ${
                      isDark
                        ? "text-neutral-400 bg-neutral-900 border-neutral-800"
                        : "text-stone-600 bg-stone-100 border-stone-200"
                    }`}
                  >
                    Kolkata Workshop
                  </span>
                </div>

                {/* Primary Hero Feature Graphic */}
                <div
                  className={`my-4 rounded-xl overflow-hidden border ${
                    isDark ? "border-neutral-800 bg-neutral-900/50" : "border-stone-200 bg-stone-50"
                  }`}
                >
                  <ProductGraphic type="name-plate" className="w-full h-44" />
                </div>

                {/* Mini Grid of 3 Metal Categories */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div
                    onClick={() => {
                      if (onSelectProduct) onSelectProduct("school-badge");
                      scrollToSection("products");
                    }}
                    className={`cursor-pointer group p-2 rounded-lg border transition-all text-center ${
                      isDark
                        ? "bg-neutral-900/80 border-neutral-800 hover:border-amber-500/50"
                        : "bg-stone-50 border-stone-200 hover:border-amber-400 shadow-sm"
                    }`}
                  >
                    <div className="w-full h-16 rounded overflow-hidden mb-1 flex items-center justify-center bg-neutral-950">
                      <ProductGraphic type="school-badge" className="w-full h-full p-1" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold block truncate ${
                        isDark
                          ? "text-neutral-300 group-hover:text-amber-300"
                          : "text-stone-700 group-hover:text-amber-800"
                      }`}
                    >
                      School Badges
                    </span>
                  </div>

                  <div
                    onClick={() => {
                      if (onSelectProduct) onSelectProduct("wall-letter");
                      scrollToSection("products");
                    }}
                    className={`cursor-pointer group p-2 rounded-lg border transition-all text-center ${
                      isDark
                        ? "bg-neutral-900/80 border-neutral-800 hover:border-amber-500/50"
                        : "bg-stone-50 border-stone-200 hover:border-amber-400 shadow-sm"
                    }`}
                  >
                    <div className="w-full h-16 rounded overflow-hidden mb-1 flex items-center justify-center bg-neutral-950">
                      <ProductGraphic type="wall-letter" className="w-full h-full p-1" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold block truncate ${
                        isDark
                          ? "text-neutral-300 group-hover:text-amber-300"
                          : "text-stone-700 group-hover:text-amber-800"
                      }`}
                    >
                      Metal Letters
                    </span>
                  </div>

                  <div
                    onClick={() => {
                      if (onSelectProduct) onSelectProduct("brass-arts");
                      scrollToSection("products");
                    }}
                    className={`cursor-pointer group p-2 rounded-lg border transition-all text-center ${
                      isDark
                        ? "bg-neutral-900/80 border-neutral-800 hover:border-amber-500/50"
                        : "bg-stone-50 border-stone-200 hover:border-amber-400 shadow-sm"
                    }`}
                  >
                    <div className="w-full h-16 rounded overflow-hidden mb-1 flex items-center justify-center bg-neutral-950">
                      <ProductGraphic type="brass-arts" className="w-full h-full p-1" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold block truncate ${
                        isDark
                          ? "text-neutral-300 group-hover:text-amber-300"
                          : "text-stone-700 group-hover:text-amber-800"
                      }`}
                    >
                      Brass Arts
                    </span>
                  </div>
                </div>

                {/* Footer Tag */}
                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-[11px] ${
                    isDark ? "border-neutral-800/80 text-neutral-400" : "border-stone-200 text-stone-600"
                  }`}
                >
                  <span>Custom sizes, metals & designs</span>
                  <span className="text-amber-500 font-semibold">9+ Product Lines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
