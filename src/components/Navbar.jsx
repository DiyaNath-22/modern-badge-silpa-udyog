import React, { useState, useEffect } from "react";
import BrandLogo from "./BrandLogo";
import { navItems } from "../constants/data";
import { BUSINESS_CONFIG } from "../config/business";
import { useTheme } from "../context/ThemeContext";
import { Menu, X, Phone, MessageSquare, ArrowRight, Sun, Moon } from "lucide-react";

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section
      const sections = ["hero", "products", "process", "services", "why-us", "gallery", "about", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileDrawerOpen(false);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileDrawerOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isDark
          ? scrolled
            ? "bg-neutral-950/90 backdrop-blur-md border-b border-amber-500/20 shadow-xl shadow-black/40 py-2.5"
            : "bg-neutral-950/70 backdrop-blur-sm border-b border-neutral-800/80 py-3.5"
          : scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-amber-300/40 shadow-md shadow-stone-300/40 py-2.5"
            : "bg-white/80 backdrop-blur-sm border-b border-stone-200/80 py-3.5"
      }`}
    >
      {/* Top micro bar with phone, location & socials */}
      <div
        className={`hidden md:block border-b pb-1 mb-2 text-xs transition-colors ${
          isDark
            ? "border-neutral-800/60 text-neutral-400"
            : "border-stone-200 text-stone-600"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-500 font-semibold">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {BUSINESS_CONFIG.subtitle}
            </span>
            <span className={isDark ? "text-neutral-600" : "text-stone-300"}>|</span>
            <span className={isDark ? "hover:text-neutral-300" : "hover:text-stone-900 transition-colors"}>
              {BUSINESS_CONFIG.address.line1}, Kolkata - 700 061 ({BUSINESS_CONFIG.address.busStop})
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_CONFIG.phoneTel}
              className={`flex items-center gap-1.5 transition-colors ${
                isDark ? "hover:text-amber-400 text-neutral-300" : "hover:text-amber-700 text-stone-800"
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-semibold">Call: {BUSINESS_CONFIG.phone}</span>
            </a>
            <span className={isDark ? "text-neutral-600" : "text-stone-300"}>|</span>
            <a
              href={BUSINESS_CONFIG.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-500 hover:text-emerald-400 transition-colors font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            {BUSINESS_CONFIG.FACEBOOK_URL && (
              <>
                <span className={isDark ? "text-neutral-600" : "text-stone-300"}>|</span>
                <a
                  href={BUSINESS_CONFIG.FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-blue-500 transition-colors font-medium"
                  aria-label="Facebook Profile"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </>
            )}
            {BUSINESS_CONFIG.INSTAGRAM_URL && (
              <>
                <span className={isDark ? "text-neutral-600" : "text-stone-300"}>|</span>
                <a
                  href={BUSINESS_CONFIG.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-pink-500 transition-colors font-medium"
                  aria-label="Instagram Profile"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <BrandLogo />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item, index) => {
              const targetId = item.href.slice(1);
              const isActive = activeSection === targetId;
              return (
                <a
                  key={index}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, targetId)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? "text-amber-400 bg-amber-950/40 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                        : "text-amber-800 bg-amber-100/70 border border-amber-300 shadow-sm"
                      : isDark
                        ? "text-neutral-300 hover:text-amber-300 hover:bg-neutral-900/60"
                        : "text-stone-700 hover:text-amber-800 hover:bg-stone-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Controls (Day/Night Mode Toggle & Quote CTA) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Day / Night Mode Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-center ${
                isDark
                  ? "bg-neutral-900 border-neutral-800 text-amber-400 hover:border-amber-500/50 hover:bg-neutral-800"
                  : "bg-stone-100 border-stone-300 text-amber-600 hover:border-amber-400 hover:bg-stone-200"
              }`}
              aria-label={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
              title={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
            >
              {isDark ? (
                <Sun className="w-4 h-4 animate-spin-slow text-yellow-400" />
              ) : (
                <Moon className="w-4 h-4 text-stone-800" />
              )}
            </button>

            <a
              href={BUSINESS_CONFIG.phoneTel}
              className={`hidden 2xl:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                isDark
                  ? "text-neutral-300 hover:text-amber-400 border-neutral-700/80 hover:border-amber-500/40"
                  : "text-stone-800 hover:text-amber-700 border-stone-300 hover:border-amber-500/50"
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{BUSINESS_CONFIG.phone}</span>
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="relative group overflow-hidden rounded-lg p-px font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 rounded-lg transition-all duration-300 group-hover:opacity-90" />
              <div
                className={`relative px-5 py-2.5 rounded-[7px] font-bold transition-all duration-200 flex items-center gap-1.5 ${
                  isDark
                    ? "bg-neutral-950 text-amber-300 group-hover:bg-transparent group-hover:text-neutral-950"
                    : "bg-amber-500 text-neutral-950 group-hover:bg-amber-400"
                }`}
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
            </button>
          </div>

          {/* Mobile Right Icons (Theme Toggle + Phone + Menu) */}
          <div className="xl:hidden flex items-center gap-2">
            {/* Day / Night Toggle for Mobile */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? "bg-neutral-900 border-neutral-800 text-yellow-400"
                  : "bg-stone-100 border-stone-300 text-stone-800"
              }`}
              aria-label={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-stone-800" />}
            </button>

            <a
              href={BUSINESS_CONFIG.phoneTel}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? "bg-neutral-900 border-amber-500/30 text-amber-400 hover:bg-amber-950/40"
                  : "bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100"
              }`}
              aria-label="Call Modern Badge Silpa Udyog"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={toggleNavbar}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? "bg-neutral-900 border-neutral-800 text-neutral-200 hover:text-amber-400"
                  : "bg-stone-100 border-stone-300 text-stone-800 hover:text-amber-800"
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileDrawerOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileDrawerOpen && (
          <div
            className={`fixed inset-0 z-50 backdrop-blur-2xl xl:hidden p-5 sm:p-6 flex flex-col justify-between overflow-y-auto animate-fadeIn min-h-screen ${
              isDark ? "bg-neutral-950/98 text-neutral-100" : "bg-white/98 text-stone-900"
            }`}
          >
            <div>
              <div
                className={`flex justify-between items-center pb-4 border-b ${
                  isDark ? "border-neutral-800" : "border-stone-200"
                }`}
              >
                <BrandLogo className="h-9 w-9" textClassName="text-base" />
                <button
                  onClick={toggleNavbar}
                  className={`p-2 rounded-lg border ${
                    isDark
                      ? "text-neutral-400 hover:text-neutral-100 bg-neutral-900 border-neutral-800"
                      : "text-stone-600 hover:text-stone-900 bg-stone-100 border-stone-300"
                  }`}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Day / Night Switch Bar in Mobile Drawer */}
              <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isDark ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-600" />}
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">
                    {isDark ? "Night Mode (Dark)" : "Day Mode (Light)"}
                  </span>
                </div>
                <button
                  onClick={toggleTheme}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    isDark
                      ? "bg-neutral-900 text-yellow-300 border-neutral-700"
                      : "bg-white text-stone-900 border-stone-300 shadow-sm"
                  }`}
                >
                  {isDark ? "Switch to Day" : "Switch to Night"}
                </button>
              </div>

              <ul className="flex flex-col space-y-2 mt-4">
                {navItems.map((item, index) => {
                  const targetId = item.href.slice(1);
                  const isActive = activeSection === targetId;
                  return (
                    <li key={index}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, targetId)}
                        className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-all ${
                          isActive
                            ? isDark
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold"
                              : "bg-amber-100 text-amber-800 border border-amber-300 font-semibold"
                            : isDark
                              ? "text-neutral-300 hover:bg-neutral-900 hover:text-amber-300"
                              : "text-stone-700 hover:bg-stone-100 hover:text-amber-800"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-60" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div
              className={`mt-8 pt-6 border-t space-y-3 pb-8 ${
                isDark ? "border-neutral-800" : "border-stone-200"
              }`}
            >
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full py-3.5 px-4 rounded-lg bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-neutral-950 font-bold text-base shadow-lg shadow-amber-950/40 flex items-center justify-center gap-2"
              >
                <span>Get a Quote / Enquire</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={BUSINESS_CONFIG.phoneTel}
                  className={`flex items-center justify-center gap-2 py-3 px-3 rounded-lg border text-sm font-semibold ${
                    isDark
                      ? "bg-neutral-900 border-neutral-700 text-neutral-200 hover:border-amber-500"
                      : "bg-stone-100 border-stone-300 text-stone-800 hover:border-amber-500"
                  }`}
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Call Us</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/50 text-sm font-semibold"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Social Links Row in Mobile Menu */}
              {(BUSINESS_CONFIG.FACEBOOK_URL || BUSINESS_CONFIG.INSTAGRAM_URL) && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {BUSINESS_CONFIG.FACEBOOK_URL && (
                    <a
                      href={BUSINESS_CONFIG.FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-blue-500 hover:border-blue-500/40 text-xs font-semibold ${
                        isDark ? "bg-neutral-900 border-neutral-800" : "bg-stone-100 border-stone-300"
                      }`}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                  )}
                  {BUSINESS_CONFIG.INSTAGRAM_URL && (
                    <a
                      href={BUSINESS_CONFIG.INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-pink-500 hover:border-pink-500/40 text-xs font-semibold ${
                        isDark ? "bg-neutral-900 border-neutral-800" : "bg-stone-100 border-stone-300"
                      }`}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                      <span>Instagram</span>
                    </a>
                  )}
                </div>
              )}

              <p className="text-center text-xs opacity-60 pt-2">
                {BUSINESS_CONFIG.address.line1}, Kolkata - 700 061
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
