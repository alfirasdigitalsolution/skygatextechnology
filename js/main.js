/**
 * Al Firas Digital Solution (F.D.S.)
 * Main Application Entry Point
 */

import { renderHeaderAndFooter } from "./navigation.js";
import { getCurrentLang, applyLanguage } from "./translations.js";
import { initAnimations } from "./animations.js";

document.addEventListener("DOMContentLoaded", () => {
  renderHeaderAndFooter();
  applyLanguage(getCurrentLang());
  initAnimations();
});