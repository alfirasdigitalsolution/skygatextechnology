/**
 * Sky GateX Technology
 * Centralized Corporate Configuration
 * Edit all company contact details, API endpoints, and regional settings here.
 */

export const SITE_CONFIG = {
  company: {
    name: "Sky GateX Technology",
    nameAr: "سكاي غيت إكس للتكنولوجيا",
    initials: "SGT",
    tagline: "Your Vision. Our Digital Expertise. Unlimited Possibilities.",
    taglineAr: "Ã˜Â±Ã˜Â¤Ã™Å Ã˜ÂªÃ™Æ’. Ã˜Â®Ã˜Â¨Ã˜Â±Ã˜ÂªÃ™â€ Ã˜Â§ Ã˜Â§Ã™â€žÃ˜Â±Ã™â€šÃ™â€¦Ã™Å Ã˜Â©. Ã˜Â¥Ã™â€¦Ã™Æ’Ã˜Â§Ã™â€ Ã™Å Ã˜Â§Ã˜Âª Ã™â€žÃ˜Â§ Ã™â€¦Ã˜Â­Ã˜Â¯Ã™Ë†Ã˜Â¯Ã˜Â©.",
    websiteUrl: "https://www.skygatextechnology.com", // Replace with live domain upon deployment
    logoPath: "assets/logos/skygatex-logo.svg",
    foundedYear: 2026
  },

  contact: {
    email: "info@skygatextechnology.com", // Replace with official corporate email
    salesEmail: "projects@skygatextechnology.com",
    phoneDisplay: "+00 000 000 0000", // Replace with the official international phone
    phoneRaw: "+00000000000",
    whatsappNumber: "00000000000", // Digits only with country code (no '+' or spaces)
    whatsappDefaultMessageEn: "Hello Sky GateX Technology, I would like to inquire about your digital services.",
    whatsappDefaultMessageAr: "Ù…Ø±Ø­Ø¨Ù‹Ø§ØŒ Ø£Ù†Ø§ Ù…Ù‡ØªÙ… Ø¨Ø®Ø¯Ù…Ø§Øª Ø³ÙƒØ§ÙŠ ØºÙŠØª Ø¥ÙƒØ³ Ù„Ù„ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§."
  },

  formIntegration: {
    // Configure Formspree endpoint OR EmailJS credentials for real email delivery
    provider: "formspree", // Options: "formspree" | "emailjs"
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_FORM_ID", // Replace with active Formspree ID
    emailjs: {
      serviceId: "YOUR_EMAILJS_SERVICE_ID",
      templateId: "YOUR_EMAILJS_TEMPLATE_ID",
      publicKey: "YOUR_EMAILJS_PUBLIC_KEY"
    }
  },

  socials: {
    linkedin: "https://linkedin.com/company/your-company",
    instagram: "https://instagram.com/your-company",
    facebook: "https://facebook.com/your-company",
    x: "https://x.com/your-company",
    tiktok: "https://tiktok.com/@your-company"
  }
};