import React from "react";
import { BUSINESS_CONFIG } from "../config/business";
import { MapPin, Navigation, Bus, Landmark, Phone, ExternalLink } from "lucide-react";

export const LocationSection = () => {
  return (
    <section id="location" className="py-16 lg:py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 mb-3">
              <MapPin className="w-3.5 h-3.5" />
              Visit Our Workshop
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-neutral-100 mb-3 tracking-tight">
              Business Location
            </h2>
            <p className="text-sm sm:text-base text-neutral-400">
              Conveniently located in Kolkata for consultations, sample inspections, and order collections.
            </p>
          </div>

          {/* Polished Location Card */}
          <div className="relative bg-neutral-900/90 border border-amber-500/40 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl overflow-hidden backdrop-blur-md">
            {/* Background Map Graphic Accent */}
            <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Left Column: Structured Address Details */}
              <div className="md:col-span-7 space-y-5 sm:space-y-6">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Manufacturing Workshop & Office
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-neutral-100 mt-1">
                    {BUSINESS_CONFIG.name}
                  </h3>
                </div>

                <div className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm text-neutral-300">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-100">{BUSINESS_CONFIG.address.line1}</p>
                      <p className="text-neutral-400">
                        {BUSINESS_CONFIG.address.city} - {BUSINESS_CONFIG.address.pincode}, {BUSINESS_CONFIG.address.state}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <span className="text-neutral-300 font-medium">
                      Landmark: <span className="text-amber-300">{BUSINESS_CONFIG.address.landmark}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                      <Bus className="w-4 h-4" />
                    </div>
                    <span className="text-neutral-300 font-medium">
                      Nearest Bus Stop: <span className="text-amber-300">{BUSINESS_CONFIG.address.busStop}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <a
                      href={BUSINESS_CONFIG.phoneTel}
                      className="text-neutral-200 font-bold hover:text-amber-400 transition-colors"
                    >
                      Mob: {BUSINESS_CONFIG.phone}
                    </a>
                  </div>
                </div>

                {/* Get Directions Button */}
                <div className="pt-2">
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 font-bold text-sm shadow-lg shadow-amber-950/40 hover:scale-[1.02] active:scale-95 transition-all group"
                  >
                    <Navigation className="w-4 h-4 text-neutral-950 fill-neutral-950 group-hover:rotate-12 transition-transform" />
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Stylized Interactive Map Preview Card */}
              <div className="md:col-span-5">
                <div className="relative rounded-2xl bg-neutral-950 border border-amber-500/30 p-5 text-center space-y-4 shadow-xl">
                  {/* Decorative Radar / Compass Visual */}
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-500/20 via-neutral-900 to-amber-950/40 border border-amber-500/40 flex items-center justify-center relative">
                    <div className="w-16 h-16 rounded-full border border-amber-500/20 animate-ping absolute" />
                    <MapPin className="w-8 h-8 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-neutral-200">
                      Kolkata - 700 061
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      Porui Main Road • Bakultala
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300 text-left space-y-1">
                    <p className="flex justify-between">
                      <span className="text-neutral-500">City:</span>
                      <span className="font-semibold text-neutral-200">Kolkata, WB</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-neutral-500">Direct Route:</span>
                      <span className="font-semibold text-neutral-200">Via Bakultala Bus Stop</span>
                    </p>
                  </div>

                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs text-amber-400 font-semibold hover:underline"
                  >
                    Open Live Navigation Map →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
