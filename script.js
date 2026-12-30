/**
 * BENMAR SOLUTIONS — Interactividad principal & Demos en vivo (v4)
 */

(function () {
  "use strict";

  const cfg = window.BENMAR_CONFIG || {};
  const contact = cfg.contact || {};
  const formCfg = cfg.contactForm || {};

  // 1. Selector de Tema Oscuro / Claro (Dark Obsidian por defecto)
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("benmar-theme");
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      if (next === "light") {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("benmar-theme", next);
    });
  }

  // 2. Spotlight Hover Cursor Effect en tarjetas Bento
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 3. Construir URL de WhatsApp (o fallback placeholder)
  function getWhatsAppHref(customText) {
    const cleanNumber = (contact.whatsappNumber || "").replace(/[^\d]/g, "");
    if (cleanNumber.length >= 8) {
      const msg = encodeURIComponent(customText || contact.whatsappMessage || "");
      return `https://wa.me/${cleanNumber}${msg ? `?text=${msg}` : ""}`;
    }
    return contact.whatsappFallbackHref || "#contacto";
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

  const floatBtn = document.querySelector("[data-float-cta]");
  if (floatBtn) {
    floatBtn.setAttribute("href", isRealWa ? waHref : "#contacto");
    if (isRealWa) {
      floatBtn.setAttribute("target", "_blank");
      floatBtn.setAttribute("rel", "noopener noreferrer");
      floatBtn.setAttribute("aria-label", "Escribinos por WhatsApp");
    }
  }

  // 4. Aplicar Email desde config.js
  if (contact.email) {
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      el.setAttribute("href", `mailto:${contact.email}`);
    });
    document.querySelectorAll("[data-email-text]").forEach((el) => {
      el.textContent = contact.email;
    });
  }

  // 5. Año dinámico en footer
  const yearEl = document.querySelector("[data-year]");
  if (yearEl && cfg.copyrightYear) {
    yearEl.textContent = cfg.copyrightYear;
  }

  // 6. Navbar sticky al hacer scroll
  const navbar = document.getElementById("navbar");
  function handleScroll() {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 7. Menú móvil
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
      if (window.innerWidth > 920) closeMobileMenu();
    });
  }

  // =========================================================================
  // 8. SHOWCASE DE PROYECTOS & 4 DEMOS INTERACTIVAS EN VIVO
  // =========================================================================
  const tabs = document.querySelectorAll("[data-mockup-tab]");
  const panels = document.querySelectorAll("[data-mockup-panel]");
  const projectCards = document.querySelectorAll("[data-project-card]");
  const windowTitle = document.querySelector("[data-window-title]");
  const toastEl = document.getElementById("demo-live-toast");
  const demoStageEl = document.getElementById("demo-interactiva");
  const demoFooterCta = document.getElementById("demo-footer-cta");

  const demoPrefills = {
    gimnasio: {
      rubro: "Gimnasio / Centro Deportivo",
      msg: "Hola! Vi la demo de FitCore y me gustaría cotizar una aplicación web para administrar socios, cuotas y accesos.",
    },
    packaging: {
      rubro: "Emprendimiento / Marca Comercial",
      msg: "Hola! Vi la demo de EcoPack y quiero una landing page informativa con catálogo y cotizador para mi marca.",
    },
    ecommerce: {
      rubro: "Tienda Online / E-Commerce",
      msg: "Hola! Vi la demo de PipoKids y quiero desarrollar un e-commerce autogestionable con carrito y pagos.",
    },
    construccion: {
      rubro: "PyME Construcción / Corralón",
      msg: "Hola! Vi la demo de ObraStock y necesito un sistema de gestión básico para stock, listas de precios y presupuestos.",
    },
  };

  let activeDemoKey = "gimnasio";
  let toastTimeout = null;

  function showDemoToast(message) {
    if (!toastEl) return;
    toastEl.textContent = `✓ ${message}`;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.textContent = "";
    }, 4200);
  }

  function formatARS(num) {
    return "$ " + Math.round(num).toLocaleString("es-AR");
  }

  function activateDemo(targetKey, shouldScroll) {
    activeDemoKey = targetKey;

    tabs.forEach((t) => {
      const isMatch = t.getAttribute("data-mockup-tab") === targetKey;
      t.classList.toggle("active", isMatch);
      t.setAttribute("aria-selected", String(isMatch));
      if (isMatch && windowTitle) {
        windowTitle.textContent = t.getAttribute("data-tab-url") || "";
      }
    });

    panels.forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-mockup-panel") === targetKey);
    });

    projectCards.forEach((card) => {
      card.classList.toggle("is-selected", card.getAttribute("data-project-card") === targetKey);
    });

    if (toastEl) toastEl.textContent = "";

    if (shouldScroll && demoStageEl) {
      demoStageEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateDemo(tab.getAttribute("data-mockup-tab"), false);
    });
  });

  document.querySelectorAll("[data-select-demo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateDemo(btn.getAttribute("data-select-demo"), true);
    });
  });

  document.querySelectorAll("[data-jump-demo]").forEach((link) => {
    link.addEventListener("click", () => {
      const key = link.getAttribute("data-jump-demo");
      if (key) activateDemo(key, false);
    });
  });

  // Pre-llenado inteligente del formulario de contacto según el proyecto elegido
  const rubroInput = document.getElementById("rubro");
  const mensajeInput = document.getElementById("mensaje");
  const nombreInput = document.getElementById("nombre");

  function prefillContactForm(rubro, msg) {
    if (rubroInput && rubro) rubroInput.value = rubro;
    if (mensajeInput && msg) mensajeInput.value = msg;
    setTimeout(() => {
      if (nombreInput) nombreInput.focus();
    }, 450);
  }

  document.querySelectorAll("[data-prefill-rubro]").forEach((el) => {
    el.addEventListener("click", () => {
      prefillContactForm(
        el.getAttribute("data-prefill-rubro"),
        el.getAttribute("data-prefill-msg")
      );
    });
  });

  if (demoFooterCta) {
    demoFooterCta.addEventListener("click", () => {
      const info = demoPrefills[activeDemoKey];
      if (info) prefillContactForm(info.rubro, info.msg);
    });
  }

  // --- Interactividad Demo 1: Gimnasio ---
  const gymFilterBtns = document.querySelectorAll("[data-gym-filter]");
  const gymRows = document.querySelectorAll("#gym-members-tbody tr");
  const gymCheckinCounter = document.getElementById("gym-checkins-count");
  let gymCheckins = 87;

  gymFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-gym-filter");
      gymFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      gymRows.forEach((row) => {
        const status = row.getAttribute("data-gym-status");
        row.style.display = filter === "all" || status === filter ? "" : "none";
      });
    });
  });

  document.querySelectorAll("[data-gym-checkin]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("done")) return;
      gymCheckins += 1;
      if (gymCheckinCounter) gymCheckinCounter.textContent = String(gymCheckins);
      btn.textContent = "✓ Ingresó hoy";
      btn.classList.add("done");
      showDemoToast("Acceso validado e ingreso registrado en tiempo real.");
    });
  });

  document.querySelectorAll("[data-gym-remind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "✓ Aviso enviado";
      btn.classList.add("done");
      showDemoToast("Recordatorio automático de cuota enviado al WhatsApp del socio.");
    });
  });

  // --- Interactividad Demo 2: Landing Packaging ---
  const packLineBtns = document.querySelectorAll("[data-pack-line]");
  const packQtyBtns = document.querySelectorAll("[data-pack-qty]");
  const packSelectedLine = document.getElementById("pack-selected-line");
  const packUnitPrice = document.getElementById("pack-unit-price");
  const packTotalNote = document.getElementById("pack-total-note");
  const packDemoCta = document.getElementById("pack-demo-cta");

  let currentPackLine = "Cajas Mailer E-Commerce";
  let currentPackBase = 680;
  let currentPackQty = 500;
  let currentPackDisc = 0.85;

  function updatePackQuote() {
    const unit = Math.round(currentPackBase * currentPackDisc);
    const total = unit * currentPackQty;
    const days = currentPackQty >= 1000 ? "10 días hábiles" : "7 días hábiles";
    if (packSelectedLine) packSelectedLine.textContent = `Línea: ${currentPackLine}`;
    if (packUnitPrice) packUnitPrice.textContent = `${formatARS(unit)} c/u`;
    if (packTotalNote) {
      packTotalNote.textContent = `Total tirada (${currentPackQty} u.): ${formatARS(total)} · Entrega en ${days}`;
    }
  }

  packLineBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      packLineBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentPackLine = btn.getAttribute("data-pack-line") || currentPackLine;
      currentPackBase = Number(btn.getAttribute("data-pack-base")) || 680;
      updatePackQuote();
    });
  });

  packQtyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      packQtyBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentPackQty = Number(btn.getAttribute("data-pack-qty")) || 500;
      currentPackDisc = Number(btn.getAttribute("data-pack-disc")) || 1;
      updatePackQuote();
    });
  });

  if (packDemoCta) {
    packDemoCta.addEventListener("click", () => {
      showDemoToast(
        `En la landing real, este botón abre WhatsApp con "${currentPackQty} u. de ${currentPackLine}" ya cargado.`
      );
    });
  }

  // --- Interactividad Demo 3: E-Commerce Niños ---
  const kidsFilterBtns = document.querySelectorAll("[data-kids-filter]");
  const kidsCards = document.querySelectorAll("[data-kids-age]");
  const kidsCartDisplay = document.getElementById("kids-cart-display");
  let kidsCartCount = 1;
  let kidsCartTotal = 28900;

  kidsFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const age = btn.getAttribute("data-kids-filter");
      kidsFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      kidsCards.forEach((card) => {
        card.style.display = age === "all" || card.getAttribute("data-kids-age") === age ? "" : "none";
      });
    });
  });

  document.querySelectorAll("[data-kids-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const price = Number(btn.getAttribute("data-kids-add")) || 0;
      kidsCartCount += 1;
      kidsCartTotal += price;
      if (kidsCartDisplay) {
        kidsCartDisplay.textContent = `🛒 Carrito (${kidsCartCount}) · ${formatARS(kidsCartTotal)}`;
      }
      const prev = btn.textContent;
      btn.textContent = "✓ Agregado";
      btn.classList.add("done");
      showDemoToast(`Producto sumado al carrito · Subtotal actualizado: ${formatARS(kidsCartTotal)}`);
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("done");
      }, 1200);
    });
  });

  // --- Interactividad Demo 4: Sistema Gestión PyME Construcción ---
  const erpRaiseBtn = document.getElementById("erp-raise-prices");
  const erpPdfBtn = document.getElementById("erp-export-pdf");
  const erpPriceCells = document.querySelectorAll("[data-erp-price]");
  let erpMultiplier = 1;

  if (erpRaiseBtn) {
    erpRaiseBtn.addEventListener("click", () => {
      erpMultiplier = erpMultiplier >= 1.15 ? 1 : erpMultiplier * 1.05;
      erpPriceCells.forEach((cell) => {
        const base = Number(cell.getAttribute("data-erp-price")) || 0;
        cell.textContent = formatARS(base * erpMultiplier);
      });
      if (erpMultiplier === 1) {
        erpRaiseBtn.textContent = "⚡ +5% Actualizar lista proveedor";
        showDemoToast("Lista de precios restaurada a sus valores base.");
      } else {
        const pct = Math.round((erpMultiplier - 1) * 100);
        erpRaiseBtn.textContent = `⚡ +5% Aplicado (+${pct}% acum.)`;
        showDemoToast(`Precios de materiales actualizados un +5% al instante en todo el catálogo.`);
      }
    });
  }

  if (erpPdfBtn) {
    erpPdfBtn.addEventListener("click", () => {
      showDemoToast("Presupuesto #00412 generado en PDF con membrete de la PyME listo para enviar.");
    });
  }

  // =========================================================================
  // 9. VISOR LIGHTBOX PARA FOTOS DEL EQUIPO Y FAMILIA
  // =========================================================================
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Fotografía Benmar Solutions";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightboxModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(
        trigger.getAttribute("data-lightbox-src"),
        trigger.getAttribute("data-lightbox-caption")
      );
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(
          trigger.getAttribute("data-lightbox-src"),
          trigger.getAttribute("data-lightbox-caption")
        );
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // =========================================================================
  // 10. FORMULARIO DE CONTACTO (Formspree / WhatsApp / Demo)
  // =========================================================================
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const nombre = (form.elements.nombre?.value || "").trim();
      const rubro = (form.elements.rubro?.value || "").trim();
      const mensaje = (form.elements.mensaje?.value || "").trim();

      if (!nombre || !rubro || !mensaje) {
        statusEl.textContent = "Por favor completá los tres campos para poder responderte mejor.";
        statusEl.className = "form-status error";
        return;
      }

      const submitBtn = form.querySelector("button[type='submit']");
      if (submitBtn) submitBtn.disabled = true;

      const endpoint = (formCfg.formspreeEndpoint || "").trim();

      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ nombre, rubro, mensaje }),
          });
          if (!res.ok) throw new Error("Error en el envío");
          statusEl.textContent = "¡Gracias! Recibimos tu consulta y te respondemos a la brevedad.";
          statusEl.className = "form-status success";
          form.reset();
        } catch {
          statusEl.textContent =
            "No pudimos enviar el formulario en este momento. Escribinos por WhatsApp o por correo.";
          statusEl.className = "form-status error";
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      if (isRealWa) {
        const text = `Hola Marcos y Marianela (Benmar Solutions)! Soy ${nombre} (${rubro}). Consulta: ${mensaje}`;
        window.open(getWhatsAppHref(text), "_blank", "noopener,noreferrer");
        statusEl.textContent = "Abrimos WhatsApp con tu consulta lista para enviar.";
        statusEl.className = "form-status success";
        form.reset();
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      statusEl.textContent =
        "¡Consulta lista! Configurá tu número de WhatsApp o Formspree en config.js para recibirlas directo, o escribinos por LinkedIn / Email.";
      statusEl.className = "form-status success";
      form.reset();
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  // =========================================================================
  // 11. ANIMACIONES AL HACER SCROLL (IntersectionObserver)
  // =========================================================================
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
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
})();
