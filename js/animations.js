import { getCurrentLang } from "./translations.js?v=20261224-ar2";

/**
 * Sky GateX Technology
 * Scroll Reveal & Subtle Motion Controller
 */

export function initAnimations() {
  initHeroMotion();

  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initHeroMotion() {
  const phraseElement = document.getElementById("heroRotatingText");
  if (!phraseElement) return;

  const phrases = {
    en: [
      "Digital experiences that move your business forward.",
      "Websites and apps built around your next big idea.",
      "One partner for every stage of your digital growth."
    ],
    ar: [
      "تجارب رقمية تدفع أعمالك إلى الأمام.",
      "مواقع وتطبيقات تحول أفكارك إلى واقع.",
      "شريك واحد في كل مرحلة من نموك الرقمي."
    ]
  };

  let currentLanguage = getCurrentLang();
  let phraseIndex = 0;
  let transitionTimeout;

  function showPhrase(language, index, animate) {
    currentLanguage = language;
    phraseIndex = index % phrases[language].length;

    if (!animate) {
      phraseElement.textContent = phrases[language][phraseIndex];
      phraseElement.classList.remove("is-changing");
      return;
    }

    phraseElement.classList.add("is-changing");
    window.clearTimeout(transitionTimeout);
    transitionTimeout = window.setTimeout(() => {
      phraseElement.textContent = phrases[language][phraseIndex];
      phraseElement.classList.remove("is-changing");
    }, 260);
  }

  showPhrase(currentLanguage, 0, false);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reduceMotion.matches) {
    window.setInterval(() => {
      showPhrase(currentLanguage, phraseIndex + 1, true);
    }, 3200);
  }

  document.addEventListener("languageChanged", (event) => {
    showPhrase(event.detail.lang, 0, false);
  });
}