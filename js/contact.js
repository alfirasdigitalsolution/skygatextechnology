/**
 * Sky GateX Technology
 * Lead Capture, Validation, Auto-Service Selection & Real Email Delivery
 */

import { SITE_CONFIG } from "./config.js";
import { getCurrentLang, TEXT_TRANSLATIONS } from "./translations.js?v=20261224-ar2";

export function initContactForm() {
  const form = document.getElementById("sgtContactForm");
  if (!form) return;

  const serviceSelect = document.getElementById("serviceRequired");
  const statusBox = document.getElementById("formStatusBox");
  const whatsappDirectBtn = document.getElementById("contactWhatsAppDirect");
  let statusMessages = null;

  function showStatus(className, english, arabic) {
    if (!statusBox) return;
    statusMessages = { english, arabic, className };
    statusBox.className = `form-status ${className}`;
    statusBox.textContent = getCurrentLang() === "ar" ? arabic : english;
  }

  document.addEventListener("languageChanged", (event) => {
    if (!statusMessages || !statusBox) return;
    statusBox.textContent = event.detail.lang === "ar"
      ? statusMessages.arabic
      : statusMessages.english;
  });

  // 1. Populate dynamic contact info from config.js
  const emailDisplay = document.getElementById("cfgEmail");
  const phoneDisplay = document.getElementById("cfgPhone");
  const mapContainer = document.getElementById("officeMapContainer");

  if (emailDisplay) emailDisplay.textContent = SITE_CONFIG.contact.email;
  if (phoneDisplay) phoneDisplay.textContent = SITE_CONFIG.contact.phoneDisplay;

  if (whatsappDirectBtn) {
    function updateWhatsAppLink(lang) {
      const message = lang === "ar"
        ? SITE_CONFIG.contact.whatsappDefaultMessageAr
        : SITE_CONFIG.contact.whatsappDefaultMessageEn;
      whatsappDirectBtn.href = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    }

    updateWhatsAppLink(getCurrentLang());
    document.addEventListener("languageChanged", (event) => {
      updateWhatsAppLink(event.detail.lang);
    });
  }

  // Render map iframe only when verified office map URL is configured
  if (mapContainer) {
    mapContainer.innerHTML = `
        <div class="card" style="text-align:center;padding:36px;">
          <i class="fa-solid fa-map-location-dot gold-text" style="font-size:2.4rem;margin-bottom:14px;"></i>
          <h4 style="font-family:var(--font-body);margin-bottom:8px;">International Service Coverage</h4>
          <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:0;">
            Remote consultations and project delivery are available for clients in international markets.
          </p>
        </div>
      `;
  }

  // 2. Auto-select service if passed via URL (?service=...)
  const params = new URLSearchParams(window.location.search);
  const requestedService = params.get("service");
  if (requestedService && serviceSelect) {
    const targetLower = requestedService.trim().toLowerCase();
    for (const option of serviceSelect.options) {
      if (
        option.value.toLowerCase() === targetLower ||
        option.text.toLowerCase().includes(targetLower)
      ) {
        serviceSelect.value = option.value;
        break;
      }
      const estimate = params.get("estimate");
      const descriptionField = document.getElementById("description");
      if (estimate && descriptionField) {
        const estimateLabel = getCurrentLang() === "ar" ? "تفاصيل تقدير المشروع:" : "Project estimate details:";
        descriptionField.value = `${descriptionField.value ? `${descriptionField.value}\n` : ""}${estimateLabel} ${estimate}`;
      }
    }
  }

  // 3. Validation Helper
  function setFieldError(fieldId, message) {
    const errEl = document.getElementById(`${fieldId}Error`);
    if (errEl) errEl.textContent = message;
  }

  function clearAllErrors() {
    form.querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));
    if (statusBox) {
      statusBox.className = "form-status";
      statusBox.textContent = "";
      statusMessages = null;
    }
  }

  function validateForm(data) {
    let isValid = true;
    clearAllErrors();

    if (!data.fullName || data.fullName.trim().length < 2) {
      setFieldError("fullName", "Please enter your full name (at least 2 characters).");
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email.trim())) {
      setFieldError("email", "Please enter a valid corporate or personal email address.");
      isValid = false;
    }

    const phoneClean = data.phone.replace(/[^\d+]/g, "");
    if (!phoneClean || phoneClean.length < 7) {
      setFieldError("phone", "Please enter a valid telephone or WhatsApp number with country code.");
      isValid = false;
    }

    if (!data.country) {
      setFieldError("country", "Please select your country.");
      isValid = false;
    }

    if (!data.serviceRequired) {
      setFieldError("serviceRequired", "Please select the service you require.");
      isValid = false;
    }

    if (!data.description || data.description.trim().length < 15) {
      setFieldError("description", "Please provide at least 15 characters describing your project goals.");
      isValid = false;
    }

    return isValid;
  }

  // 4. Real Email Submission Handler (Formspree or EmailJS)
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      fullName: form.fullName.value.trim(),
      companyName: form.companyName.value.trim() || "Not specified",
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      country: form.country.value.trim(),
      serviceRequired: form.serviceRequired.value.trim(),
      budget: form.budget.value.trim() || "Not specified",
      description: form.description.value.trim(),
      submittedAt: new Date().toISOString()
    };

    if (!validateForm(payload)) return;

    const submitBtn = document.getElementById("submitInquiryBtn");
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending Inquiry...`;

    try {
      const { provider, formspreeEndpoint, emailjs } = SITE_CONFIG.formIntegration;

      if (provider === "formspree") {
        if (!formspreeEndpoint || formspreeEndpoint.includes("YOUR_FORMSPREE_FORM_ID")) {
          throw new Error(
            "Email delivery endpoint is not yet configured. Please set your active Formspree ID in js/config.js or contact us directly via WhatsApp."
          );
        }

        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("The email server rejected the request. Please verify your Formspree configuration or reach out via WhatsApp.");
        }
      } else if (provider === "emailjs") {
        if (!emailjs.serviceId || emailjs.serviceId.includes("YOUR_EMAILJS")) {
          throw new Error(
            "EmailJS credentials are not yet configured in js/config.js. Please add your Service ID, Template ID, and Public Key."
          );
        }

        const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailjs.serviceId,
            template_id: emailjs.templateId,
            user_id: emailjs.publicKey,
            template_params: payload
          })
        });

        if (!response.ok) {
          throw new Error("EmailJS delivery failed. Please check your credentials or contact us via WhatsApp.");
        }
      } else {
        throw new Error("Invalid formIntegration provider configured in js/config.js.");
      }

      showStatus(
        "success",
        `Inquiry delivered successfully. Thank you, ${payload.fullName}. Our team at ${SITE_CONFIG.company.name} (${SITE_CONFIG.company.initials}) has received your inquiry regarding ${payload.serviceRequired} and will respond promptly.`,
        `تم إرسال استفسارك بنجاح. شكرًا لك ${payload.fullName}. استلم فريق ${SITE_CONFIG.company.name} (${SITE_CONFIG.company.initials}) استفسارك بشأن ${TEXT_TRANSLATIONS[payload.serviceRequired] || payload.serviceRequired} وسنرد عليك قريبًا.`
      );
      form.reset();
    } catch (err) {
      showStatus(
        "error",
        `Delivery notice: ${err.message}`,
        `تعذر إرسال الاستفسار: ${TEXT_TRANSLATIONS[err.message] || err.message}`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  });
}