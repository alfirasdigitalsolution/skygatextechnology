/**
 * Al Firas Digital Solution (F.D.S.)
 * Centralized Corporate Configuration
 * Edit all company contact details, API endpoints, and regional settings here.
 */

export const SITE_CONFIG = {
  company: {
    name: "Al Firas Digital Solution",
    nameAr: "شركة الفراس للحلول الرقمية",
    initials: "F.D.S.",
    tagline: "Your Vision. Our Digital Expertise. Unlimited Possibilities.",
    taglineAr: "رؤيتك. خبرتنا الرقمية. إمكانيات لا محدودة.",
    websiteUrl: "https://www.alfirasdigital.com", // Replace with live domain upon deployment
    logoPath: "assets/logos/fds-logo.svg",
    foundedYear: 2026
  },

  contact: {
    email: "info@alfirasdigital.com", // Replace with official corporate email
    salesEmail: "projects@alfirasdigital.com",
    phoneDisplay: "+00 000 000 0000", // Replace with the official international phone
    phoneRaw: "+00000000000",
    whatsappNumber: "00000000000", // Digits only with country code (no '+' or spaces)
    whatsappDefaultMessageEn: "Hello Al Firas Digital Solution (F.D.S.), I would like to inquire about your digital services.",
    whatsappDefaultMessageAr: "مرحباً شركة الفراس للحلول الرقمية (F.D.S.)، أود الاستفسار عن خدماتكم الرقمية."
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