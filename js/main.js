/**
 * Sky GateX Technology
 * Main Application Entry Point
 */

import { renderHeaderAndFooter } from "./navigation.js?v=20261225-logo";
import { getCurrentLang, applyLanguage } from "./translations.js?v=20261224-ar2";
import { initAnimations } from "./animations.js";

document.addEventListener("DOMContentLoaded", () => {
  renderHeaderAndFooter();
  applyLanguage(getCurrentLang());
  initAnimations();
});