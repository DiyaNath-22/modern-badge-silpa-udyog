/**
 * Business Configuration for MODERN BADGE SILPA UDYOG
 * 
 * Update this file whenever contact details, email addresses, or social media links change.
 */

export const BUSINESS_CONFIG = {
  // Company Identification
  name: "MODERN BADGE SILPA UDYOG",
  shortName: "Modern Badge",
  tagline: "Precision Crafted. Professionally Engraved.",
  subtitle: "Manufacturer & Engraver",
  locationTag: "Kolkata, West Bengal",
  
  // Phone & Calling
  phone: "99038 47918",
  rawPhone: "9903847918",
  phoneTel: "tel:+919903847918",
  
  // WhatsApp Integration
  whatsappNumber: "919903847918",
  whatsappDefaultMessage: "Hello MODERN BADGE SILPA UDYOG, I would like to enquire about your products and services.",
  getWhatsAppUrl: (customMessage) => {
    const msg = customMessage || "Hello MODERN BADGE SILPA UDYOG, I would like to enquire about your products and services.";
    return `https://wa.me/919903847918?text=${encodeURIComponent(msg)}`;
  },

  // Full Physical Address
  address: {
    line1: "40/1, Porui Main Road",
    city: "Kolkata",
    pincode: "700 061",
    state: "West Bengal",
    country: "India",
    landmark: "Near Jogashram Mandir",
    busStop: "Bakultala",
    fullFormatted: "40/1, Porui Main Road, Kolkata - 700 061 (Near Jogashram Mandir, Bus Stop: Bakultala)",
  },

  // Google Maps Search / Directions
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=40%2F1+Porui+Main+Road+Kolkata+700061+Bakultala",

  /**
   * CONFIGURABLE PLACEHOLDERS:
   * Leave as empty string ("") until official accounts are provided.
   * Do NOT invent fake emails or social links.
   */
  BUSINESS_EMAIL: "", // to be filled if email provided
  FACEBOOK_URL: "https://www.facebook.com/nath.biswajit.969",
  INSTAGRAM_URL: "https://www.instagram.com/nath.biswajit.969/",
};

export default BUSINESS_CONFIG;
