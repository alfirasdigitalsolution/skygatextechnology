/**
 * Al Firas Digital Solution (F.D.S.)
 * Portfolio Data Architecture, Category Filtering & Modal Preview
 */

export const PORTFOLIO_PROJECTS = [
  {
    id: "example-sky-basket",
    title: "Sky Basket",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-basket-shopping",
    image: "../assets/portfolio/skybasket-preview.jpg",
    shortDesc:
      "An online supermarket for fresh groceries, everyday essentials, and same-day delivery.",
    fullDesc:
      "Sky Basket showcases a fresh grocery catalogue, featured products, weekly deals, popular brands, and convenient same-day delivery options.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://alfirasdigitalsolution.github.io/skybasket/"
  },
  {
    id: "example-alforsan-car-rental",
    title: "ALFORSAN Car Rental",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-car",
    image: "../assets/portfolio/alforsan-car-rental.jpg",
    shortDesc:
      "A premium UAE car rental website for luxury, SUV, economy, and airport delivery bookings.",
    fullDesc:
      "ALFORSAN International and UAE Mobility presents curated vehicle categories, special offers, corporate rentals, chauffeur services, airport delivery, and direct booking enquiries.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://alforsancarrental.github.io/alforsancarrental/index.html"
  },
  {
    id: "example-alforsan-car-marketplace",
    title: "ALFORSAN Car Marketplace",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-car-on",
    image: "../assets/portfolio/alforsan-car-marketplace.jpg",
    shortDesc:
      "A reviewed vehicle marketplace for buyers, private sellers, and registered dealerships.",
    fullDesc:
      "ALFORSAN Car Marketplace connects buyers with approved listings from private sellers and dealers, with searchable vehicles and an admin-reviewed publishing process.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://alforsancarrental.github.io/alforsancarmarketplace/index.html"
  },
  {
    id: "example-treasure-gate-travel",
    title: "Treasure Gate Travel",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-plane-departure",
    image: "../assets/portfolio/treasure-gate-travel.jpg",
    shortDesc:
      "A luxury and family holiday website for destinations, packages, and custom trips.",
    fullDesc:
      "Treasure Gate Travel showcases popular destinations, featured holiday packages, seasonal offers, handpicked resorts, and tailored international trip enquiries.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://treasuregatetravel.github.io/treasuregatetravel/"
  },
  {
    id: "example-al-maha-global-property",
    title: "Al Maha Global Property",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-building",
    image: "../assets/portfolio/al-maha-global-property.jpg",
    shortDesc:
      "A real estate website showcasing luxury homes, off-plan investments, and commercial properties.",
    fullDesc:
      "Al Maha Global Property presents luxury homes, off-plan investments, and commercial real estate for prospective buyers and investors.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://www.almahaglobalproperty.com/"
  },
  {
    id: "example-simsim-fun-store",
    title: "Simsim Fun Store",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-puzzle-piece",
    image: "../assets/portfolio/simsim-fun-store.jpg",
    shortDesc:
      "A family entertainment website featuring stories, videos, and interactive puzzles.",
    fullDesc:
      "Simsim Fun Store offers a collection of stories, videos, and puzzle games, including animal matching, counting, and addition activities.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://www.simsimfunstore.com/"
  },
  {
    id: "example-vynzo-social",
    title: "Vynzo Social",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-users",
    image: "../assets/portfolio/vynzo-social.jpg",
    shortDesc:
      "A social platform for sharing stories, chatting, and connecting through live streams.",
    fullDesc:
      "Vynzo Social brings people together through stories, photos, videos, blogs, chats, and live streaming.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://www.vynzosocial.com/"
  },
  {
    id: "example-dallah-w-finjan",
    title: "Dallah W Finjan",
    category: "Websites",
    isDemo: false,
    isExample: true,
    icon: "fa-mug-hot",
    image: "../assets/portfolio/dallah-w-finjan.jpg",
    shortDesc:
      "A café and lounge website showcasing its menu, atmosphere, and table reservations.",
    fullDesc:
      "Dallah W Finjan presents its coffee, breakfast, and desserts alongside a photo gallery and an online table reservation request form.",
    technologies: [],
    deliverables: [],
    liveUrl: "https://dallahwfinjan.oriqendigital.workers.dev/#home"
  },
  {
    id: "demo-corp-web",
    title: "International Corporate Portal (Demo)",
    category: "Websites",
    isDemo: true,
    icon: "fa-building-columns",
    shortDesc:
      "Bilingual corporate website demonstration featuring executive branding, regional service routing, and high-speed static architecture.",
    fullDesc:
      "A demonstration architecture illustrating how Al Firas Digital Solution builds corporate websites for international enterprises. Includes structured service pages, bilingual EN/AR RTL switching, and lead-capture routing.",
    technologies: ["HTML5", "CSS3 Grid", "Vanilla ES6+", "RTL Architecture", "SEO Schema"],
    deliverables: ["Responsive UI", "Bilingual EN/AR Layout", "Technical SEO Foundation"],
    liveUrl: ""
  },
  {
    id: "demo-ecommerce",
    title: "Royal Gold Luxury Retail Storefront (Demo)",
    category: "E-commerce",
    isDemo: true,
    icon: "fa-bag-shopping",
    shortDesc:
      "High-conversion e-commerce storefront demonstration with variant filtering, quick-view product drawers, and mobile checkout flow.",
    fullDesc:
      "A conceptual e-commerce platform built to demonstrate product catalog filtering, bilingual currency/language presentation, and streamlined mobile purchasing workflows tailored for Gulf and Levant retailers.",
    technologies: ["HTML5", "CSS3", "ES6+ State Store", "Accessible Forms"],
    deliverables: ["Catalog Filtering", "Cart & Checkout UI", "Mobile-First Product Cards"],
    liveUrl: ""
  },
  {
    id: "demo-mobile-app",
    title: "On-Demand Service & Booking Mobile UI (Demo)",
    category: "Mobile Applications",
    isDemo: true,
    icon: "fa-mobile-screen-button",
    shortDesc:
      "Cross-platform Android & iOS interface concept for real-time appointment booking, push notifications, and order tracking.",
    fullDesc:
      "A mobile application interface prototype demonstrating customer booking flows, technician status tracking, bilingual notifications, and dark-mode visual ergonomics for Android and iOS platforms.",
    technologies: ["Android UI/UX", "iOS HIG", "REST API Architecture", "Push Workflows"],
    deliverables: ["Interactive Screen Flows", "Customer & Provider Views", "Design System"],
    liveUrl: ""
  },
  {
    id: "demo-web-app",
    title: "Healthcare Clinic & Staff Operations Platform (Demo)",
    category: "Web Applications",
    isDemo: true,
    icon: "fa-calendar-check",
    shortDesc:
      "Browser-based scheduling and patient intake platform concept with role-based dashboards for doctors and reception staff.",
    fullDesc:
      "A web application demonstration highlighting structured appointment calendars, role-separated access views, and clean data tables for multi-department clinics and service centers.",
    technologies: ["Modular ES6+", "Role-Based Views", "Responsive Tables", "Form Validation"],
    deliverables: ["Patient Booking Portal", "Staff Schedule View", "Status Tracking"],
    liveUrl: ""
  },
  {
    id: "demo-custom-software",
    title: "Enterprise Inventory & Dispatch Console (Demo)",
    category: "Software Development",
    isDemo: true,
    icon: "fa-server",
    shortDesc:
      "Custom desktop and web ERP dashboard demonstration for warehouse stock monitoring, fleet dispatch, and automated reporting.",
    fullDesc:
      "A custom software prototype built to illustrate real-time KPI visualization, shipment status pipelines, and exportable operational summaries for logistics and manufacturing teams.",
    technologies: ["Custom Software Architecture", "Dashboard UI", "Data Filtering", "CSV Export"],
    deliverables: ["Operations Dashboard", "Inventory Alerts", "Role Permissions"],
    liveUrl: ""
  },
  {
    id: "demo-branding",
    title: "Executive Brand Identity & Visual Guidelines (Demo)",
    category: "Branding and Graphic Design",
    isDemo: true,
    icon: "fa-compass-drafting",
    shortDesc:
      "Complete corporate identity system demonstration pairing deep navy surfaces, metallic gold emblems, and bilingual stationery.",
    fullDesc:
      "A visual branding demonstration showcasing vector emblem design, typography pairing for Latin and Arabic scripts, social media templates, and executive presentation decks.",
    technologies: ["Vector SVG", "Brand Guidelines", "Typography System", "Print & Digital Kits"],
    deliverables: ["Logo & Monogram", "Color & Type Rules", "Social & Print Templates"],
    liveUrl: ""
  },
  {
    id: "demo-marketing",
    title: "Multi-Channel Lead Generation Funnel (Demo)",
    category: "Digital Marketing",
    isDemo: true,
    icon: "fa-bullhorn",
    shortDesc:
      "Conversion-engineered campaign landing page and SEO content funnel demonstration for high-intent B2B and B2C services.",
    fullDesc:
      "A digital marketing and SEO funnel demonstration illustrating high-converting landing page hierarchy, WhatsApp quick-action triggers, and structured search metadata.",
    technologies: ["Conversion UX", "Technical SEO", "Campaign Attribution", "WhatsApp Routing"],
    deliverables: ["Landing Page Architecture", "Ad Creative Alignment", "Lead Tracking Setup"],
    liveUrl: ""
  }
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Websites",
  "E-commerce",
  "Mobile Applications",
  "Web Applications",
  "Software Development",
  "Branding and Graphic Design",
  "Digital Marketing"
];

export function initPortfolio() {
  const filterContainer = document.getElementById("portfolioFilters");
  const gridContainer = document.getElementById("portfolioGrid");
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("projectModalBody");
  const modalClose = document.getElementById("projectModalClose");

  if (!filterContainer || !gridContainer) return;

  let activeCategory = "All";

  function renderFilters() {
    filterContainer.innerHTML = PORTFOLIO_CATEGORIES.map(
      (cat) => `
        <button type="button" class="filter-btn ${cat === activeCategory ? "active" : ""}" data-category="${cat}">
          ${cat}
        </button>
      `
    ).join("");

    filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "All";
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const filtered =
      activeCategory === "All"
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

    gridContainer.innerHTML = filtered
      .map(
        (project) => `
        <article class="card portfolio-card${project.image ? " portfolio-card--preview" : ""}">
          <div class="portfolio-thumb${project.image ? " portfolio-thumb--preview" : ""}">
            ${project.isDemo ? '<span class="demo-badge">Demonstration Concept</span>' : project.isExample ? '<span class="demo-badge">Website Example</span>' : ""}
            ${project.image
              ? `<img class="portfolio-preview" src="${project.image}" alt="${project.title} homepage preview" loading="lazy">`
              : `<i class="fa-solid ${project.icon} gold-text" style="font-size:3rem;"></i>`}
          </div>
          <div class="portfolio-body">
            <div class="portfolio-category">${project.category}</div>
            <h3 class="card-title">${project.title}</h3>
            <p class="card-text">${project.shortDesc}</p>
            ${project.technologies.length ? `<div class="tech-tags">
              ${project.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
            </div>` : ""}
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;">
              <button type="button" class="btn btn-outline-gold btn-sm view-project-btn" data-id="${project.id}">
                View Details
              </button>
              ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-outline-gold btn-sm">Visit Website</a>` : ""}
              <a href="./contact.html?service=${encodeURIComponent(project.category)}" class="btn btn-gold btn-sm">
                Request Similar Build
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    gridContainer.querySelectorAll(".view-project-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const project = PORTFOLIO_PROJECTS.find((p) => p.id === id);
        if (project) openProjectModal(project);
      });
    });
  }

  function openProjectModal(project) {
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
      <div class="portfolio-category" style="margin-bottom:6px;">${project.category} • ${project.isDemo ? "Demonstration Concept" : project.isExample ? "Website Example" : "Project"}</div>
      <h2 style="font-size:1.75rem;margin-bottom:16px;">${project.title}</h2>
      ${project.image ? `<img class="portfolio-modal-preview" src="${project.image}" alt="${project.title} homepage preview">` : ""}
      <p style="color:var(--text-silver);margin-bottom:22px;">${project.fullDesc}</p>

      ${project.deliverables.length ? `<h4 style="font-family:var(--font-body);color:var(--gold-primary);margin-bottom:10px;">Key Deliverables</h4>
      <ul class="card-benefits" style="border-top:none;padding-top:0;margin-bottom:20px;">
        ${project.deliverables.map((d) => `<li><i class="fa-solid fa-check"></i><span>${d}</span></li>`).join("")}
      </ul>` : ""}

      ${project.technologies.length ? `<h4 style="font-family:var(--font-body);color:var(--gold-primary);margin-bottom:10px;">Technologies & Standards</h4>
      <div class="tech-tags" style="margin-bottom:26px;">
        ${project.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
      </div>` : ""}

      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="./contact.html?service=${encodeURIComponent(project.category)}" class="btn btn-gold">
          Start a Project Like This
        </a>
        ${
          project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-outline-gold">Visit Website</a>`
            : ""
        }
      </div>
    `;

    modal.classList.add("open");
  }

  modalClose?.addEventListener("click", () => modal?.classList.remove("open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  renderFilters();
  renderProjects();
}