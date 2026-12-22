/**
 * BENMAR SOLUTIONS — Interactividad principal
 */

(function () {
  "use strict";

  const cfg = window.BENMAR_CONFIG || {};
  const contact = cfg.contact || {};
  const photos = cfg.teamPhotos || {};

  // 1. Construir URL de WhatsApp (o fallback placeholder #whatsapp)
  function getWhatsAppHref() {
    const cleanNumber = (contact.whatsappNumber || "").replace(/[^\d]/g, "");
    if (cleanNumber.length >= 8) {
      const msg = encodeURIComponent(contact.whatsappMessage || "");
      return `https://wa.me/${cleanNumber}${msg ? `?text=${msg}` : ""}`;
    }
    return contact.whatsappFallbackHref || "#whatsapp";
  }

  const waHref = getWhatsAppHref();
  const isRealWa = waHref.startsWith("https://wa.me/");

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", waHref);
    if (isRealWa) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  // 2. Aplicar Email y Redes Sociales desde config.js
  if (contact.email) {
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      el.setAttribute("href", `mailto:${contact.email}`);
    });
    document.querySelectorAll("[data-email-text]").forEach((el) => {
      el.textContent = contact.email;
    });
  }

  function applySocialLink(selector, url) {
    if (!url) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.setAttribute("href", url);
      if (/^https?:\/\//i.test(url)) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  applySocialLink("[data-instagram-link]", contact.instagramUrl);
  applySocialLink("[data-linkedin-link]", contact.linkedinUrl);

  // 3. Reemplazar placeholders de foto del equipo si hay rutas en config.js
  Object.entries(photos).forEach(([key, src]) => {
    if (!src) return;
    const container = document.querySelector(`[data-team-avatar="${key}"]`);
    if (!container) return;
    const name = container.getAttribute("data-team-name") || key;
    container.innerHTML = `<img src="${src}" alt="Foto de ${name}" loading="lazy">`;
  });

  // 4. Año dinámico en footer
  const yearEl = document.querySelector("[data-year]");
  if (yearEl && cfg.copyrightYear) {
    yearEl.textContent = cfg.copyrightYear;
  }

  // 5. Navbar sticky con sombra al hacer scroll
  const navbar = document.getElementById("navbar");
  function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 12) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 6. Menú móvil
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMobileMenu();
    });
  }

  // 7. Tabs interactivos de la vista previa de sistemas (mockups)
  const tabs = document.querySelectorAll("[data-mockup-tab]");
  const panels = document.querySelectorAll("[data-mockup-panel]");
  const windowTitle = document.querySelector("[data-window-title]");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-mockup-tab");
      const title = tab.getAttribute("data-tab-title");

      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      panels.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-mockup-panel") === target);
      });

      if (windowTitle && title) {
        windowTitle.textContent = title;
      }
    });
  });

  // 8. Animaciones sutiles al hacer scroll (IntersectionObserver)
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
})();
