import React, { useState, useEffect } from "react";
import { BUSINESS_CONFIG } from "../config/business";
import { products } from "../constants/data";
import {
  Phone,
  MessageSquare,
  MapPin,
  Send,
  CheckCircle,
  Mail,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const ContactSection = ({ selectedProductName }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    quantity: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProductName) {
      setFormData((prev) => ({ ...prev, product: selectedProductName }));
    }
  }, [selectedProductName]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your full name.";
    if (!formData.phone.trim()) {
      errs.phone = "Please enter your phone number.";
    } else if (!/^[0-9+ -]{8,15}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number.";
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.product) errs.product = "Please select a product or requirement.";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);
  };

  const handleSendViaWhatsApp = () => {
    const formattedMsg = `*Enquiry for MODERN BADGE SILPA UDYOG*
*Name:* ${formData.name || "Customer"}
*Phone:* ${formData.phone || "Not specified"}
*Email:* ${formData.email || "Not specified"}
*Product:* ${formData.product || "General Enquiry"}
*Quantity:* ${formData.quantity || "Not specified"}
*Message:* ${formData.message || "Please provide quotation and specifications."}`;

    window.open(BUSINESS_CONFIG.getWhatsAppUrl(formattedMsg), "_blank");
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      product: "",
      quantity: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-16 lg:py-24 relative bg-neutral-950/90 border-t border-neutral-800/80">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-neutral-100 mb-4 tracking-tight">
            Let's Create Something for You
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            Have a requirement? Contact us for custom manufacturing and engraving.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Details & WhatsApp Banner */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-900/80 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold font-serif text-neutral-100 mb-2">
                Direct Contact
              </h3>
              <p className="text-xs text-neutral-400 mb-6">
                Reach out directly via phone or WhatsApp for prompt discussions regarding design proofs, dimensions, and bulk pricing.
              </p>

              <div className="space-y-4">
                {/* Phone Call Button */}
                <a
                  href={BUSINESS_CONFIG.phoneTel}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-amber-500/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Call Us Directly
                    </span>
                    <span className="text-base font-bold text-neutral-100 group-hover:text-amber-300 transition-colors">
                      {BUSINESS_CONFIG.phone}
                    </span>
                  </div>
                </a>

                {/* WhatsApp Chat Button */}
                <a
                  href={BUSINESS_CONFIG.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-400/60 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                      WhatsApp Messaging
                    </span>
                    <span className="text-base font-bold text-neutral-100 group-hover:text-emerald-300 transition-colors">
                      +91 {BUSINESS_CONFIG.phone}
                    </span>
                  </div>
                </a>

                {/* Social Connect: Facebook & Instagram */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BUSINESS_CONFIG.FACEBOOK_URL && (
                    <a
                      href={BUSINESS_CONFIG.FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-blue-500/50 transition-all group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                          Facebook
                        </span>
                        <span className="text-xs font-bold text-neutral-200 group-hover:text-blue-300 transition-colors truncate block">
                          Biswajit Nath
                        </span>
                      </div>
                    </a>
                  )}

                  {BUSINESS_CONFIG.INSTAGRAM_URL && (
                    <a
                      href={BUSINESS_CONFIG.INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-pink-500/50 transition-all group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                          Instagram
                        </span>
                        <span className="text-xs font-bold text-neutral-200 group-hover:text-pink-300 transition-colors truncate block">
                          @nath.biswajit.969
                        </span>
                      </div>
                    </a>
                  )}
                </div>

                {/* Address Card */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-amber-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Workshop Address
                    </span>
                    <p className="text-xs text-neutral-200 font-medium mt-0.5">
                      {BUSINESS_CONFIG.address.line1}, {BUSINESS_CONFIG.address.city} - {BUSINESS_CONFIG.address.pincode}
                    </p>
                    <p className="text-[11px] text-amber-400/90 mt-0.5">
                      {BUSINESS_CONFIG.address.landmark} • Bus Stop: {BUSINESS_CONFIG.address.busStop}
                    </p>
                  </div>
                </div>

                {/* Configured Email if present */}
                {BUSINESS_CONFIG.BUSINESS_EMAIL && (
                  <a
                    href={`mailto:${BUSINESS_CONFIG.BUSINESS_EMAIL}`}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-amber-500/40 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-amber-400 flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                        Email Us
                      </span>
                      <span className="text-xs font-bold text-neutral-100 group-hover:text-amber-300">
                        {BUSINESS_CONFIG.BUSINESS_EMAIL}
                      </span>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Custom Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
              {submitted ? (
                <div className="py-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-neutral-100">
                      Enquiry Prepared Successfully!
                    </h3>
                    <p className="text-sm text-neutral-300 max-w-md mx-auto mt-2 leading-relaxed">
                      Thank you <span className="text-amber-300 font-semibold">{formData.name}</span>. For the fastest response and instant quote discussion, send your prepared details directly to our WhatsApp.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 text-left max-w-md mx-auto text-xs space-y-1.5 text-neutral-300">
                    <p><span className="text-neutral-500">Selected Product:</span> <strong className="text-amber-300">{formData.product}</strong></p>
                    <p><span className="text-neutral-500">Contact Number:</span> <strong>{formData.phone}</strong></p>
                    {formData.quantity && <p><span className="text-neutral-500">Quantity:</span> {formData.quantity}</p>}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleSendViaWhatsApp}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-sm shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send to WhatsApp Now</span>
                    </button>
                    <button
                      onClick={resetForm}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold text-sm"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        Full Name <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Subir Das"
                        className={`w-full px-4 py-3 rounded-xl bg-neutral-950 border text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none transition-colors ${
                          errors.name
                            ? "border-red-500 focus:border-red-400"
                            : "border-neutral-800 focus:border-amber-500/60"
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        Phone Number <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 99038 47918"
                        className={`w-full px-4 py-3 rounded-xl bg-neutral-950 border text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none transition-colors ${
                          errors.phone
                            ? "border-red-500 focus:border-red-400"
                            : "border-neutral-800 focus:border-amber-500/60"
                        }`}
                      />
                      {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email (Optional) */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        Email Address <span className="text-neutral-500">(Optional)</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. contact@school.edu"
                        className={`w-full px-4 py-3 rounded-xl bg-neutral-950 border text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none transition-colors ${
                          errors.email
                            ? "border-red-500 focus:border-red-400"
                            : "border-neutral-800 focus:border-amber-500/60"
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                    </div>

                    {/* Quantity */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        Estimated Quantity
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="e.g. 50 pcs / 500 pcs / 1 unit"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500/60"
                      />
                    </div>
                  </div>

                  {/* Product / Requirement Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Product / Requirement <span className="text-amber-400">*</span>
                    </label>
                    <select
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-neutral-950 border text-sm text-neutral-100 focus:outline-none transition-colors ${
                        errors.product
                          ? "border-red-500 focus:border-red-400"
                          : "border-neutral-800 focus:border-amber-500/60"
                      }`}
                    >
                      <option value="" className="bg-neutral-900 text-neutral-400">
                        -- Select Product Category --
                      </option>
                      {products.map((p) => (
                        <option key={p.id} value={p.name} className="bg-neutral-900 text-neutral-100">
                          {p.name} ({p.badgeType})
                        </option>
                      ))}
                      <option value="Custom Manufacturing Requirement" className="bg-neutral-900 text-amber-300">
                        ★ Custom Manufacturing / Engraving (Other)
                      </option>
                    </select>
                    {errors.product && <p className="text-[11px] text-red-400 mt-1">{errors.product}</p>}
                  </div>

                  {/* Message / Specifications */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Specifications & Requirements
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe dimensions, metal preferences, lettering text, delivery timeline, or any special requests..."
                      className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500/60 resize-none"
                    />
                  </div>

                  {/* Submit Buttons */}
                  <div className="pt-3 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 font-bold text-sm shadow-lg shadow-amber-950/40 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Send Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleSendViaWhatsApp}
                      className="py-3.5 px-6 rounded-xl bg-emerald-950/60 border border-emerald-500/40 hover:bg-emerald-900/60 text-emerald-300 font-bold text-sm transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      <span>Direct WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
