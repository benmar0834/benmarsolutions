/**
 * BENMAR SOLUTIONS — Interactividad principal & 4 Demos con UI/UX Propia (v5)
 */

(function () {
  "use strict";

  const cfg = window.BENMAR_CONFIG || {};
  const contact = cfg.contact || {};
  const formCfg = cfg.contactForm || {};

  // 1. Selector de Tema Oscuro / Claro de la web principal de Benmar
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

  // =========================================================================
  // 3. CANALES DE CONTACTO
  // =========================================================================

  // --- 3a. Agenda Cal.com (canal principal) -------------------------------
  const sched = cfg.scheduling || {};
  const calUser = (sched.username || "").trim().replace(/^@/, "");
  const calSlug = (sched.eventSlug || "").trim();
  const hasCal = calUser.length > 0;
  const calHref = hasCal
    ? `https://cal.com/${calUser}${calSlug ? `/${calSlug}` : ""}`
    : "#contacto";

  // Si todavía no hay cuenta de Cal.com, los botones bajan al formulario en
  // lugar de quedar rotos. El visitante nunca ve un aviso de configuración.
  document.querySelectorAll("[data-schedule-link]").forEach((el) => {
    el.setAttribute("href", calHref);
    if (hasCal) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
    const labelEl = el.querySelector("[data-schedule-label]");
    if (labelEl && sched.label) labelEl.textContent = sched.label;
  });

  // --- 3b. WhatsApp (opcional, apagado por defecto) -----------------------
  // El número NO se escribe en el HTML. Se arma recién al hacer click, y solo
  // si contact.exposeWhatsApp es true. Esto frena scrapers automáticos; no
  // protege contra alguien que inspeccione el código en el navegador.
  const waEnabled = contact.exposeWhatsApp === true;

  function buildWaNumber() {
    const parts = Array.isArray(contact.whatsappParts) ? contact.whatsappParts : [];
    return parts.join("").replace(/[^\d]/g, "");
  }

  function getWhatsAppHref(customText) {
    const num = buildWaNumber();
    if (!waEnabled || num.length < 8) return "";
    const msg = encodeURIComponent(customText || contact.whatsappMessage || "");
    return `https://wa.me/${num}${msg ? `?text=${msg}` : ""}`;
  }

  const isRealWa = waEnabled && buildWaNumber().length >= 8;

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    if (!isRealWa) {
      // Sin WhatsApp activo el botón se retira del DOM, en vez de quedar
      // apuntando a un ancla que no hace nada.
      el.remove();
      return;
    }
    el.removeAttribute("hidden");
    el.setAttribute("href", "#contacto");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(getWhatsAppHref(), "_blank", "noopener,noreferrer");
    });
  });

  const floatBtn = document.querySelector("[data-float-cta]");
  if (floatBtn) {
    if (isRealWa) {
      floatBtn.setAttribute("href", "#contacto");
      floatBtn.setAttribute("aria-label", "Escribinos por WhatsApp");
      floatBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.open(getWhatsAppHref(), "_blank", "noopener,noreferrer");
      });
    } else {
      // Sin WhatsApp, el botón flotante pasa a ser el de agendar reunión.
      floatBtn.setAttribute("href", calHref);
      floatBtn.setAttribute("aria-label", sched.label || "Agendar una reunión");
      if (hasCal) {
        floatBtn.setAttribute("target", "_blank");
        floatBtn.setAttribute("rel", "noopener noreferrer");
      }
    }
  }

  // --- 3c. Instagram: ocultar el link si no hay cuenta cargada -------------
  if (!(contact.instagramUrl || "").trim()) {
    document.querySelectorAll("[data-instagram-link]").forEach((el) => el.remove());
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
  // 8. DEMO INTERACTIVA (panel de gestión para gimnasio)
  // =========================================================================
  // Quedó una sola demo. Ya no hay pestañas ni conmutador de marcas: el
  // orquestador de las 4 identidades se eliminó junto con esas demos.
  const toastEl = document.getElementById("demo-live-toast");

  let toastTimeout = null;

  function showDemoToast(message) {
    if (!toastEl) return;
    toastEl.textContent = `✓ ${message}`;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.textContent = "";
    }, 4500);
  }

  function formatARS(num) {
    return "$ " + Math.round(num).toLocaleString("es-AR");
  }

  // Pre-llenado del formulario desde cualquier botón que lo pida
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

  // =========================================================================
  // DEMO: Panel de recepción de un gimnasio (validación por DNI/QR)
  // =========================================================================
  const gymFilterBtns = document.querySelectorAll("[data-gym-filter]");
  const gymCards = document.querySelectorAll("#titan-members-grid [data-gym-status]");
  const gymCheckinCounter = document.getElementById("gym-checkins-count");
  const titanOccLabel = document.getElementById("titan-occ-label");
  const titanOccFill = document.getElementById("titan-occ-fill");
  const titanScanBtn = document.getElementById("titan-scan-btn");
  const titanDniInput = document.getElementById("titan-dni-input");
  const titanScanFeedback = document.getElementById("titan-scan-feedback");

  let gymCheckins = 87;
  let gymInRoom = 65;
  const gymCapacity = 90;

  function registerGymEntry(memberLabel) {
    gymCheckins += 1;
    gymInRoom = Math.min(gymCapacity, gymInRoom + 1);
    if (gymCheckinCounter) gymCheckinCounter.textContent = String(gymCheckins);
    if (titanOccLabel) titanOccLabel.textContent = `${gymInRoom} / ${gymCapacity}`;
    if (titanOccFill) {
      titanOccFill.style.width = `${Math.round((gymInRoom / gymCapacity) * 100)}%`;
    }
    if (titanScanFeedback) {
      titanScanFeedback.textContent = `✓ ACCESO HABILITADO — ${memberLabel} · Molinete liberado`;
      titanScanFeedback.style.color = "#ccff00";
    }
    showDemoToast(`Ingreso validado (${memberLabel}) · Ocupación actual ${gymInRoom}/${gymCapacity}.`);
  }

  if (titanScanBtn) {
    titanScanBtn.addEventListener("click", () => {
      const typed = (titanDniInput?.value || "").trim();
      const label = typed ? `DNI ${typed}` : "QR Pase Libre";
      registerGymEntry(label);
      if (titanDniInput) titanDniInput.value = "";
    });
  }

  if (titanDniInput) {
    titanDniInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        titanScanBtn?.click();
      }
    });
  }

  gymFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-gym-filter");
      gymFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      gymCards.forEach((card) => {
        const status = card.getAttribute("data-gym-status");
        card.style.display = filter === "all" || status === filter ? "" : "none";
      });
    });
  });

  document.querySelectorAll("[data-gym-checkin]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("done")) return;
      btn.textContent = "✓ EN SALA";
      btn.classList.add("done");
      registerGymEntry("Socio verificado");
    });
  });

  document.querySelectorAll("[data-gym-remind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "✓ ENVIADO";
      btn.classList.add("done");
      showDemoToast("Link de renovación enviado por WhatsApp.");
    });
  });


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

      // Sin endpoint configurado: abrimos el cliente de correo del visitante
      // con la consulta ya redactada. Funciona siempre y no expone ningún
      // número. Lo importante es que el mensaje NUNCA se pierde en silencio.
      const destino = (contact.email || "").trim();

      if (destino) {
        const asunto = `Consulta web — ${rubro} — ${nombre}`;
        const cuerpo =
          `Hola Marcos y Marianela,\n\n` +
          `Mi nombre es ${nombre}.\n` +
          `Rubro o tipo de proyecto: ${rubro}\n\n` +
          `${mensaje}\n\n` +
          `— Enviado desde benmarsolutions.com`;

        window.location.href =
          `mailto:${destino}` +
          `?subject=${encodeURIComponent(asunto)}` +
          `&body=${encodeURIComponent(cuerpo)}`;

        statusEl.innerHTML =
          `Te abrimos tu correo con la consulta ya escrita — solo resta apretar enviar. ` +
          `Si no se abrió solo, escribinos a <strong>${destino}</strong>.`;
        statusEl.className = "form-status success";
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      // Último recurso: no borramos lo que escribió ni fingimos que se envió.
      statusEl.textContent =
        "No pudimos abrir el envío automático. Escribinos por LinkedIn y te respondemos igual.";
      statusEl.className = "form-status error";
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
