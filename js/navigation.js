/**
 * Sky GateX Technology
 * Navigation, Layout Shell & Interactive Chrome Module
 */

import { SITE_CONFIG } from "./config.js?v=20261225-logo";
import { getCurrentLang, toggleLanguage } from "./translations.js?v=20261224-ar2";

function getRootPrefix() {
  return window.location.pathname.includes("/pages/") ? "../" : "./";
}

function getActivePageKey() {
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith("/") || path.endsWith("/index.html")) return "home";
  if (path.includes("about.html")) return "about";
  if (path.includes("services.html")) return "services";
  if (path.includes("pricing.html")) return "pricing";
  if (path.includes("portfolio.html")) return "portfolio";
  if (path.includes("process.html")) return "process";
  if (path.includes("industries.html")) return "industries";
  if (path.includes("blog.html")) return "blog";
  if (path.includes("contact.html")) return "contact";
  return "home";
}

export function renderHeaderAndFooter() {
  const prefix = getRootPrefix();
  const active = getActivePageKey();
  const lang = getCurrentLang();
  const waMsg = encodeURIComponent(
    lang === "ar" ? SITE_CONFIG.contact.whatsappDefaultMessageAr : SITE_CONFIG.contact.whatsappDefaultMessageEn
  );
  const waHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${waMsg}`;

  const headerHTML = `
    <nav class="navbar" id="mainNavbar" aria-label="Main Navigation">
      <div class="container nav-container">
        <a href="${prefix}index.html" class="nav-logo" aria-label="${SITE_CONFIG.company.name}">
          <img src="${prefix}${SITE_CONFIG.company.logoPath}" alt="${SITE_CONFIG.company.name} Logo" width="68" height="68">
        </a>

        <ul class="nav-menu" id="navMenu">
          <li><a href="${prefix}index.html" class="nav-link ${active === "home" ? "active" : ""}" data-i18n="nav_home">Home</a></li>
          <li><a href="${prefix}pages/about.html" class="nav-link ${active === "about" ? "active" : ""}" data-i18n="nav_about">About Us</a></li>
          <li class="nav-item-dropdown">
            <a href="${prefix}pages/services.html" class="nav-link ${active === "services" ? "active" : ""}">
              <span data-i18n="nav_services">Services</span>
              <i class="fa-solid fa-chevron-down" style="font-size:0.72rem;"></i>
            </a>
            <div class="dropdown-menu">
              <a href="${prefix}pages/services.html#web-dev" class="dropdown-link"><i class="fa-solid fa-code"></i> <span data-i18n="shell_web">Web & E-Commerce</span></a>
              <a href="${prefix}pages/services.html#mobile-apps" class="dropdown-link"><i class="fa-solid fa-mobile-screen-button"></i> <span data-i18n="shell_mobile">Android & iOS Apps</span></a>
              <a href="${prefix}pages/services.html#custom-software" class="dropdown-link"><i class="fa-solid fa-layer-group"></i> <span data-i18n="shell_custom_web">Custom Software & Web Apps</span></a>
              <a href="${prefix}pages/services.html#branding-ui" class="dropdown-link"><i class="fa-solid fa-compass-drafting"></i> <span data-i18n="shell_branding">UI/UX & Digital Branding</span></a>
              <a href="${prefix}pages/services.html#digital-marketing" class="dropdown-link"><i class="fa-solid fa-bullhorn"></i> <span data-i18n="shell_marketing">Marketing, SEO & Ads</span></a>
            </div>
          </li>
          <li><a href="${prefix}pages/portfolio.html" class="nav-link ${active === "portfolio" ? "active" : ""}" data-i18n="nav_portfolio">Portfolio</a></li>
          <li><a href="${prefix}pages/pricing.html" class="nav-link ${active === "pricing" ? "active" : ""}" data-i18n="nav_pricing">Pricing</a></li>
          <li><a href="${prefix}pages/process.html" class="nav-link ${active === "process" ? "active" : ""}" data-i18n="nav_process">Our Process</a></li>
          <li><a href="${prefix}pages/industries.html" class="nav-link ${active === "industries" ? "active" : ""}" data-i18n="nav_industries">Industries</a></li>
          <li><a href="${prefix}pages/blog.html" class="nav-link ${active === "blog" ? "active" : ""}" data-i18n="nav_blog">Insights</a></li>
          <li><a href="${prefix}pages/contact.html" class="nav-link ${active === "contact" ? "active" : ""}" data-i18n="nav_contact">Contact Us</a></li>
        </ul>

        <div class="nav-actions">
          <button type="button" class="lang-switcher" id="langSwitcherBtn" aria-label="Switch Language">
            <i class="fa-solid fa-globe"></i>
            <span id="langSwitcherLabel">${lang === "ar" ? "EN" : "AR"}</span>
          </button>
          <a href="${prefix}pages/contact.html" class="btn btn-gold btn-sm" data-i18n="nav_cta">Start Your Project</a>
          <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Toggle Menu" aria-expanded="false">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </nav>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${prefix}index.html" class="nav-logo" style="display:inline-block;margin-bottom:18px;">
              <img src="${prefix}${SITE_CONFIG.company.logoPath}" alt="${SITE_CONFIG.company.name}" width="68" height="68">
            </a>
            <p style="color:var(--text-muted);font-size:0.93rem;"><span data-i18n="about_company_full">${SITE_CONFIG.company.name}</span> (${SITE_CONFIG.company.initials}) <span data-i18n="shell_description">delivers websites, mobile applications, custom software, branding, and growth marketing for global markets.</span></p>
            <div class="social-links">
              <a href="${SITE_CONFIG.socials.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              <a href="${SITE_CONFIG.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="${SITE_CONFIG.socials.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="${SITE_CONFIG.socials.x}" target="_blank" rel="noopener" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading" data-i18n="shell_company">Company</h4>
            <ul class="footer-links">
              <li><a href="${prefix}pages/about.html" data-i18n="nav_about">About Us</a></li>
              <li><a href="${prefix}pages/process.html" data-i18n="nav_process">Our Process</a></li>
              <li><a href="${prefix}pages/pricing.html" data-i18n="nav_pricing">Pricing</a></li>
              <li><a href="${prefix}pages/industries.html" data-i18n="sec_industries_title">Industries We Serve</a></li>
              <li><a href="${prefix}pages/portfolio.html" data-i18n="shell_portfolio">Portfolio & Demos</a></li>
              <li><a href="${prefix}pages/blog.html" data-i18n="shell_insights">Insights & Articles</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading" data-i18n="shell_capabilities">Core Capabilities</h4>
            <ul class="footer-links">
              <li><a href="${prefix}pages/services.html#web-dev" data-i18n="shell_web">Web & E-Commerce</a></li>
              <li><a href="${prefix}pages/services.html#mobile-apps" data-i18n="shell_mobile">Android & iOS Apps</a></li>
              <li><a href="${prefix}pages/services.html#custom-software" data-i18n="shell_custom">Custom Software</a></li>
              <li><a href="${prefix}pages/services.html#branding-ui" data-i18n="shell_ui">UI/UX & Branding</a></li>
              <li><a href="${prefix}pages/services.html#digital-marketing" data-i18n="shell_seo">SEO & Digital Ads</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading" data-i18n="shell_contact">Direct Contact</h4>
            <ul class="footer-links">
              <li><i class="fa-solid fa-envelope" style="color:var(--gold-primary);margin-right:8px;"></i> ${SITE_CONFIG.contact.email}</li>
              <li><i class="fa-solid fa-phone" style="color:var(--gold-primary);margin-right:8px;"></i> ${SITE_CONFIG.contact.phoneDisplay}</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; ${SITE_CONFIG.company.foundedYear} ${SITE_CONFIG.company.name} (${SITE_CONFIG.company.initials}). <span data-i18n="shell_rights">All Rights Reserved.</span></p>
          <p data-i18n="shell_clients">Serving International Clients</p>
        </div>
      </div>
    </footer>

    <a href="${waHref}" class="whatsapp-float" id="whatsappFloatBtn" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
    </a>

    <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Back to Top">
      <i class="fa-solid fa-arrow-up"></i>
    </button>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  bindNavigationEvents();
}

function bindNavigationEvents() {
  const navbar = document.getElementById("mainNavbar");
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const langBtn = document.getElementById("langSwitcherBtn");
  const backToTop = document.getElementById("backToTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }

    if (window.scrollY > 420) {
      backToTop?.classList.add("visible");
    } else {
      backToTop?.classList.remove("visible");
    }
  });

  mobileToggle?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    const icon = mobileToggle.querySelector("i");
    if (icon) {
      icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    }
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      const icon = mobileToggle?.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    });
  });

  langBtn?.addEventListener("click", () => {
    toggleLanguage();
  });

  document.addEventListener("languageChanged", (event) => {
    const whatsapp = document.getElementById("whatsappFloatBtn");
    if (!whatsapp) return;
    const message = event.detail.lang === "ar"
      ? SITE_CONFIG.contact.whatsappDefaultMessageAr
      : SITE_CONFIG.contact.whatsappDefaultMessageEn;
    whatsapp.href = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}