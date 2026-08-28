import React from "react";
import { BUSINESS_CONFIG } from "../config/business";
import BrandLogo from "./BrandLogo";
import { Award, CheckCircle, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-16 lg:py-24 relative bg-neutral-950/70 border-t border-neutral-800/80">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Brand Plaque / Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-amber-500/30 via-yellow-600/20 to-amber-800/30 blur-sm -z-10" />
              <div className="relative bg-neutral-950 border border-amber-500/30 rounded-2xl p-8 shadow-2xl space-y-6">
                <div className="flex justify-center py-2">
                  <BrandLogo className="h-16 w-16" showText={false} />
                </div>

                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-neutral-100 uppercase tracking-wide">
                    {BUSINESS_CONFIG.name}
                  </h3>
                  <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mt-1">
                    {BUSINESS_CONFIG.subtitle}
                  </p>
                </div>

                <div className="space-y-3 pt-2 text-xs text-neutral-300 border-t border-neutral-800">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-neutral-200">{BUSINESS_CONFIG.address.line1}</p>
                      <p className="text-neutral-400">{BUSINESS_CONFIG.address.city} - {BUSINESS_CONFIG.address.pincode}</p>
                      <p className="text-amber-400/90 text-[11px] font-medium mt-0.5">
                        {BUSINESS_CONFIG.address.landmark} • Bus Stop: {BUSINESS_CONFIG.address.busStop}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-neutral-800/60">
                    <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span className="font-bold text-neutral-200">Mobile: {BUSINESS_CONFIG.phone}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-center">
                    <span className="text-xs font-semibold text-amber-300">
                      Direct Manufacturing & Engraving Workshop
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Specializations */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30">
              <Award className="w-3.5 h-3.5" />
              Company Background
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-neutral-100 tracking-tight">
              About MODERN BADGE SILPA UDYOG
            </h2>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              <strong className="text-amber-300 font-semibold">{BUSINESS_CONFIG.name}</strong> is a Kolkata-based manufacturer and engraver specializing in school badges, name plates, badge letters, wall letters, key plates, cloth badges, tokens, mementos and brass arts.
            </p>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              The company focuses on customized manufacturing, precise engraving and quality finishing for schools, institutions, businesses, organizations and individual customers.
            </p>

            {/* Core Capabilities Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-neutral-300">
                  Custom School & Institutional Badges
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-neutral-300">
                  Architectural & Executive Name Plates
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-neutral-300">
                  Precision Metal & Brass Engraving
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-neutral-300">
                  Felicitation Mementos & Custom Tokens
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3 text-xs text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Dedicated to reliable craftsmanship, authentic metal finishing, and timely deliveries.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
