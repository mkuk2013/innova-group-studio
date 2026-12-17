/**
 * Innova Group — Interactive Site Behavior
 *
 * WhatsApp number is set below (international format, digits only).
 */
(() => {
  "use strict";

  const WHATSAPP_NUMBER = "923430527400";
  const WHATSAPP_DEFAULT_MESSAGE =
    "Hi Innova Group, I would like a free quote for my business.";

  /**
   * Builds a wa.me URL for the configured WhatsApp number.
   * @param {string} number
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(number, message) {
    const cleanNumber = String(number).trim();
    return `https://wa.me/${encodeURIComponent(cleanNumber)}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Configures all WhatsApp CTA buttons with the real number.
   */
  function initWhatsAppLinks() {
    const ctaLinks = document.querySelectorAll("[data-whatsapp-cta]");
    const targetHref = buildWhatsAppUrl(WHATSAPP_NUMBER, WHATSAPP_DEFAULT_MESSAGE);

    ctaLinks.forEach((link) => {
      link.setAttribute("href", targetHref);
    });
  }

  /**
   * Handles the mobile navigation drawer.
   */
  function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    };

    const openMenu = () => {
      toggle.setAttribute("aria-expanded", "true");
      menu.hidden = false;
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /**
   * Initializes accessible FAQ accordion toggles.
   */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll(".faq-trigger");
    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        const item = trigger.closest(".faq-item");

        trigger.setAttribute("aria-expanded", String(!isOpen));
        if (panel) {
          panel.hidden = isOpen;
        }
        if (item) {
          item.dataset.open = String(!isOpen);
        }
      });
    });
  }

  /**
   * Progressively reveals sections/cards as they enter the viewport.
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /**
   * Rotates the hero sample slideshow (BrightFix website, UrbanNest store,
   * BrightFix app). Auto-advances every 5 seconds; pauses on hover/focus.
   */
  function initHeroSlideshow() {
    const slideshow = document.getElementById("hero-slideshow");
    if (!slideshow) return;
    const slides = Array.from(slideshow.querySelectorAll(".slide"));
    const dots = Array.from(document.querySelectorAll(".slideshow-dot"));
    if (slides.length < 2) return;

    let current = 0;
    let timer = null;
    const DELAY = 5000;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) =>
        slide.classList.toggle("is-active", i === current)
      );
      dots.forEach((dot, i) =>
        dot.classList.toggle("is-active", i === current)
      );
    };

    const start = () => {
      if (prefersReducedMotion || timer) return;
      timer = window.setInterval(() => goTo(current + 1), DELAY);
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        stop();
        goTo(Number(dot.dataset.goto || 0));
        start();
      });
    });

    slideshow.addEventListener("mouseenter", stop);
    slideshow.addEventListener("mouseleave", start);
    slideshow.addEventListener("focusin", stop);
    slideshow.addEventListener("focusout", start);

    start();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initWhatsAppLinks();
    initMobileMenu();
    initFaqAccordion();
    initScrollReveal();
    initHeroSlideshow();
  });
})();
