import React, { useState, useEffect } from "react";
import { BUSINESS_CONFIG } from "../config/business";
import { Phone, MessageSquare, ArrowUp } from "lucide-react";

export const FloatingActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 select-none">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-neutral-900/90 border border-neutral-700 text-neutral-300 hover:text-amber-400 hover:border-amber-500/50 shadow-lg backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={BUSINESS_CONFIG.phoneTel}
        className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-neutral-950/90 border border-amber-500/40 text-amber-300 hover:bg-neutral-900 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Call Modern Badge Silpa Udyog"
      >
        <div className="w-7 h-7 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
          <Phone className="w-3.5 h-3.5" />
        </div>
        <span className="text-xs font-bold pr-1 hidden sm:inline group-hover:inline">
          Call Us
        </span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={BUSINESS_CONFIG.getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-950/50 transition-all duration-300 hover:scale-105 active:scale-95 animate-bounce-subtle"
        aria-label="Chat on WhatsApp"
      >
        <div className="w-6 h-6 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
        </div>
        <span className="text-xs font-bold pr-1 hidden sm:inline">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};

export default FloatingActions;
