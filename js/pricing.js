import { getCurrentLang, TEXT_TRANSLATIONS } from "./translations.js?v=20261224-ar2";

export const PRICING_CONFIG = {
  websiteTypes: {
    "Basic Website": { base: 1500, timeline: "5–10 working days" },
    "Business Website": { base: 3000, timeline: "10–15 working days" },
    "Professional Website": { base: 5000, timeline: "15–25 working days" },
    "E-Commerce Website": { base: 4000, timeline: "15–30 working days" },
    "Custom Web Application": { base: 8000, timeline: "30–60 working days" }
  },
  pagePrice: 180,
  complexity: {
    Standard: 0,
    Advanced: 0.15,
    Premium: 0.30
  },
  features: {
    ecommerce: 2200,
    payment: 900,
    booking: 1100,
    accounts: 850,
    blog: 650,
    multilingual: 1500
  }
};

export function initProjectCalculator() {
  const form = document.getElementById("projectCalculator");
  if (!form) return;

  const total = document.getElementById("calculatorTotal");
  const breakdown = document.getElementById("calculatorBreakdown");
  const timeline = document.getElementById("calculatorTimeline");
  const quoteLink = document.getElementById("calculatorQuoteLink");

  function formatAED(value) {
    return `AED ${Math.round(value).toLocaleString("en-AE")}`;
  }

  function calculate() {
    const data = new FormData(form);
    const websiteType = String(data.get("websiteType") || "Basic Website");
    const selected = PRICING_CONFIG.websiteTypes[websiteType] || PRICING_CONFIG.websiteTypes["Basic Website"];
    const pages = Math.max(1, Number(data.get("pages") || 1));
    const complexity = String(data.get("complexity") || "Standard");

    let estimate = selected.base + ((pages - 1) * PRICING_CONFIG.pagePrice);

    for (const [feature, price] of Object.entries(PRICING_CONFIG.features)) {
      if (data.get(feature) === "on") estimate += price;
    }

    estimate += estimate * (PRICING_CONFIG.complexity[complexity] || 0);
    estimate = Math.ceil(estimate / 50) * 50;

    const isArabic = getCurrentLang() === "ar";
    const displayType = isArabic ? (TEXT_TRANSLATIONS[websiteType] || websiteType) : websiteType;
    const displayComplexity = isArabic ? (TEXT_TRANSLATIONS[complexity] || complexity) : complexity;
    total.textContent = isArabic
      ? `${Math.round(estimate).toLocaleString("ar-AE")} درهم`
      : formatAED(estimate);
    breakdown.textContent = isArabic
      ? `${displayType} · ${pages.toLocaleString("ar-AE")} ${pages === 1 ? "صفحة" : "صفحات"} · ${displayComplexity}`
      : `${websiteType} · ${pages} page${pages === 1 ? "" : "s"} · ${complexity} complexity`;
    const timelineTranslation = TEXT_TRANSLATIONS[selected.timeline];
    timeline.textContent = isArabic ? (timelineTranslation || selected.timeline) : selected.timeline;

    const quoteService = websiteType === "E-Commerce Website"
      ? "E-commerce Website Development"
      : websiteType === "Custom Web Application"
        ? "Web Applications and Online Platforms"
        : "Corporate Website Design";
    const quoteText = isArabic
      ? `${displayType}؛ ${pages.toLocaleString("ar-AE")} صفحات؛ ${displayComplexity}؛ التقدير ${Math.round(estimate).toLocaleString("ar-AE")} درهم.`
      : `${websiteType}; ${pages} pages; ${complexity} complexity; estimated total ${formatAED(estimate)}.`;
    quoteLink.href = `./contact.html?service=${encodeURIComponent(quoteService)}&estimate=${encodeURIComponent(quoteText)}`;
  }

  form.addEventListener("change", calculate);
  form.addEventListener("input", calculate);
  document.addEventListener("languageChanged", calculate);
  calculate();
}
