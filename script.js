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
  // 8. ORQUESTADOR DE LAS 4 DEMOS CON IDENTIDAD Y UX PROPIA
  // =========================================================================
  const tabs = document.querySelectorAll("[data-mockup-tab]");
  const panels = document.querySelectorAll("[data-mockup-panel]");
  const projectCards = document.querySelectorAll("[data-project-card]");
  const stageBox = document.getElementById("mockup-stage-box");
  const windowTitle = document.querySelector("[data-window-title]");
  const toastEl = document.getElementById("demo-live-toast");
  const demoStageEl = document.getElementById("demo-interactiva");
  const demoFooterCta = document.getElementById("demo-footer-cta");

  const demoPrefills = {
    gimnasio: {
      rubro: "Gimnasio / Centro Deportivo",
      msg: "Hola! Probé la demo de TitanFit Club y quiero cotizar una app web con acceso QR, control de socios y vencimientos.",
    },
    packaging: {
      rubro: "Emprendimiento de Packaging / Marca",
      msg: "Hola! Probé la demo editorial de Kraft & Co. y me gustaría una landing page comercial con cotizador a medida.",
    },
    ecommerce: {
      rubro: "Tienda Infantil / E-Commerce",
      msg: "Hola! Probé la tienda Nubecita Kids y quiero desarrollar un e-commerce con diseño propio, carrito y medios de pago.",
    },
    construccion: {
      rubro: "PyME Construcción / Corralón",
      msg: "Hola! Probé Austral ERP y necesito un sistema de gestión para stock, listas de precios y presupuestos/remitos.",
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
    }, 4500);
  }

  function formatARS(num) {
    return "$ " + Math.round(num).toLocaleString("es-AR");
  }

  function activateDemo(targetKey, shouldScroll) {
    activeDemoKey = targetKey;

    if (stageBox) {
      stageBox.setAttribute("data-active-brand", targetKey);
    }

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

  // Pre-llenado inteligente del formulario de contacto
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

  // =========================================================================
  // DEMO 01: TITANFIT CLUB (Molinete QR/DNI + Ocupación en Sala + Cards)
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
    showDemoToast(`TitanFit: Ingreso validado (${memberLabel}) · Ocupación actual ${gymInRoom}/${gymCapacity}.`);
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
      showDemoToast("TitanFit: Link de renovación enviado automáticamente por WhatsApp.");
    });
  });

  // =========================================================================
  // DEMO 02: KRAFT & CO. (Selector Ilustrado + Acabado + Volumen)
  // =========================================================================
  const packLineBtns = document.querySelectorAll("[data-pack-line]");
  const packFinishBtns = document.querySelectorAll("[data-pack-finish]");
  const packQtyBtns = document.querySelectorAll("[data-pack-qty]");
  const packSelectedLine = document.getElementById("pack-selected-line");
  const packUnitPrice = document.getElementById("pack-unit-price");
  const packTotalNote = document.getElementById("pack-total-note");
  const packDemoCta = document.getElementById("pack-demo-cta");

  let currentPackLine = "Caja Mailer E-Commerce";
  let currentPackBase = 680;
  let currentFinishMult = 1;
  let currentFinishName = "Kraft 1 Tinta";
  let currentPackQty = 500;
  let currentPackDisc = 0.85;

  function updatePackQuote() {
    const unit = Math.round(currentPackBase * currentFinishMult * currentPackDisc);
    const total = unit * currentPackQty;
    if (packSelectedLine) packSelectedLine.textContent = currentPackLine;
    if (packUnitPrice) packUnitPrice.textContent = `${formatARS(unit)} c/u`;
    if (packTotalNote) {
      packTotalNote.textContent = `Total ${currentPackQty} u.: ${formatARS(total)} · ${currentFinishName}`;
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

  packFinishBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      packFinishBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFinishMult = Number(btn.getAttribute("data-pack-finish")) || 1;
      currentFinishName = btn.getAttribute("data-finish-name") || "Kraft 1 Tinta";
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
        `Kraft & Co.: Se preparó consulta WhatsApp por ${currentPackQty} u. de ${currentPackLine} (${currentFinishName}).`
      );
    });
  }

  // =========================================================================
  // DEMO 03: NUBECITA KIDS (Filtros + Selector Talles + Bolsita Interactiva)
  // =========================================================================
  const kidsFilterBtns = document.querySelectorAll("[data-kids-filter]");
  const kidsCards = document.querySelectorAll("[data-kids-age]");
  const kidsCartDisplay = document.getElementById("kids-cart-display");
  const kidsCartReset = document.getElementById("kids-cart-reset");
  let kidsCartCount = 1;
  let kidsCartTotal = 28900;

  function renderKidsBag() {
    if (!kidsCartDisplay) return;
    kidsCartDisplay.textContent = `🛍️ Mi Bolsita (${kidsCartCount}) · ${formatARS(kidsCartTotal)}`;
  }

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

  document.querySelectorAll("[data-nube-size]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const parent = chip.parentElement;
      parent?.querySelectorAll("[data-nube-size]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      showDemoToast(`Nubecita Kids: Talle ${chip.textContent} seleccionado.`);
    });
  });

  document.querySelectorAll("[data-kids-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const price = Number(btn.getAttribute("data-kids-add")) || 0;
      kidsCartCount += 1;
      kidsCartTotal += price;
      renderKidsBag();
      const prev = btn.textContent;
      btn.textContent = "¡Listo! ♥";
      btn.classList.add("done");
      showDemoToast(`Nubecita Kids: Sumado a tu bolsita · Total ${formatARS(kidsCartTotal)}`);
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("done");
      }, 1100);
    });
  });

  if (kidsCartReset) {
    kidsCartReset.addEventListener("click", () => {
      kidsCartCount = 0;
      kidsCartTotal = 0;
      renderKidsBag();
      showDemoToast("Nubecita Kids: Bolsita vaciada.");
    });
  }

  // =========================================================================
  // DEMO 04: AUSTRAL ERP (Buscador SKU + Ajuste +5% + Remito Split-View Vivo)
  // =========================================================================
  const australSearch = document.getElementById("austral-search-input");
  const erpRows = document.querySelectorAll("[data-erp-row]");
  const erpRaiseBtn = document.getElementById("erp-raise-prices");
  const erpPdfBtn = document.getElementById("erp-export-pdf");
  const erpClearBtn = document.getElementById("erp-clear-quote");
  const erpPriceCells = document.querySelectorAll("[data-erp-price]");
  const quoteLinesEl = document.getElementById("austral-quote-lines");
  const subtotalEl = document.getElementById("austral-subtotal");
  const discountEl = document.getElementById("austral-discount");
  const totalEl = document.getElementById("austral-total");

  let erpMultiplier = 1;
  let quoteItems = [
    { name: "Cemento Portland 50kg", base: 11800, qty: 10 },
    { name: "Hierro ADN 8mm 12m", base: 14500, qty: 4 },
  ];

  function renderAustralQuote() {
    if (!quoteLinesEl) return;
    if (quoteItems.length === 0) {
      quoteLinesEl.innerHTML = `<li class="austral-line-item" style="border-left-color:#94a3b8; color:#64748b;">Sin ítems — usá "+ Remito" en la tabla</li>`;
      if (subtotalEl) subtotalEl.textContent = "$ 0";
      if (discountEl) discountEl.textContent = "- $ 0";
      if (totalEl) totalEl.textContent = "$ 0";
      return;
    }

    let sub = 0;
    quoteLinesEl.innerHTML = quoteItems
      .map((item) => {
        const unitNow = Math.round(item.base * erpMultiplier);
        const lineTotal = unitNow * item.qty;
        sub += lineTotal;
        return `<li class="austral-line-item">
          <span><strong>${item.qty}x</strong> ${item.name}</span>
          <strong>${formatARS(lineTotal)}</strong>
        </li>`;
      })
      .join("");

    const disc = Math.round(sub * 0.1);
    const finalTotal = sub - disc;
    if (subtotalEl) subtotalEl.textContent = formatARS(sub);
    if (discountEl) discountEl.textContent = `- ${formatARS(disc)}`;
    if (totalEl) totalEl.textContent = formatARS(finalTotal);
  }

  renderAustralQuote();

  if (australSearch) {
    australSearch.addEventListener("input", () => {
      const q = australSearch.value.trim().toLowerCase();
      erpRows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = !q || text.includes(q) ? "" : "none";
      });
    });
  }

  document.querySelectorAll("[data-erp-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = btn.closest("[data-erp-row]");
      if (!row) return;
      const name = row.getAttribute("data-erp-name") || "Material";
      const base = Number(row.getAttribute("data-erp-base")) || 0;

      const existing = quoteItems.find((i) => i.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        quoteItems.push({ name, base, qty: 1 });
      }
      renderAustralQuote();
      showDemoToast(`Austral ERP: "${name}" sumado al Presupuesto #PRE-0489.`);
    });
  });

  if (erpRaiseBtn) {
    erpRaiseBtn.addEventListener("click", () => {
      erpMultiplier = erpMultiplier >= 1.15 ? 1 : erpMultiplier * 1.05;
      erpPriceCells.forEach((cell) => {
        const base = Number(cell.getAttribute("data-erp-price")) || 0;
        cell.textContent = formatARS(base * erpMultiplier);
      });
      renderAustralQuote();

      if (erpMultiplier === 1) {
        erpRaiseBtn.textContent = "⚡ +5% Lista Proveedor";
        showDemoToast("Austral ERP: Lista de precios restaurada a valores base.");
      } else {
        const pct = Math.round((erpMultiplier - 1) * 100);
        erpRaiseBtn.textContent = `⚡ +${pct}% Aplicado`;
        showDemoToast(`Austral ERP: Precios de depósito y presupuesto actualizados (+5%) al instante.`);
      }
    });
  }

  if (erpClearBtn) {
    erpClearBtn.addEventListener("click", () => {
      quoteItems = [];
      renderAustralQuote();
      showDemoToast("Austral ERP: Renglones del presupuesto reiniciados.");
    });
  }

  if (erpPdfBtn) {
    erpPdfBtn.addEventListener("click", () => {
      showDemoToast("Austral ERP: Remito / Presupuesto #PRE-0489 emitido en PDF listo para imprimir o enviar.");
    });
  }

  // =========================================================================
  // 8B. ASISTENTE INTERACTIVO PARA PERSONAS SIN CONOCIMIENTO TÉCNICO
  // =========================================================================
  const advisorData = {
    visibilidad: {
      badge: "✓ Solución recomendada · Presencia Digital",
      title: "Página Web Profesional o Landing Comercial",
      desc: "Creamos un sitio moderno, rápido y pensado para el celular que explica con claridad qué hacés, muestra fotos o trabajos reales, genera confianza inmediata y lleva las consultas directo a tu WhatsApp.",
      step1: "Dependés solo del boca en boca o redes sociales",
      step2: "Tu web con dominio propio, catálogo y contacto rápido",
      step3: "Imagen seria en Google y más consultas listas para cerrar",
      examples: "Ej: profesionales, marcas, constructoras, servicios, estudios, emprendimientos.",
      rubro: "Página Web / Landing Comercial",
      msg: "Hola! Usé la guía de su web: quiero tener presencia profesional en internet para recibir más consultas.",
    },
    ventas: {
      badge: "✓ Solución recomendada · Venta Automática 24/7",
      title: "Tienda Online o Catálogo de Pedidos (Minorista / Mayorista)",
      desc: "Tus clientes ven tus productos con fotos, precios y variantes (talles, colores o bultos), arman su pedido solos, pagan online o coordinan envío, y vos recibís todo ordenado sin contestar cien mensajes iguales.",
      step1: "Pasás precios uno por uno y perdés ventas fuera de horario",
      step2: "Tienda autogestionable con carrito, pagos y control de stock",
      step3: "Vendés a todo el país las 24 horas con todo automatizado",
      examples: "Ej: indumentaria, jugueterías, distribuidoras, gastronomía, decoración, repuestos.",
      rubro: "Tienda Online / Catálogo de Ventas",
      msg: "Hola! Quiero armar una tienda online o catálogo interactivo para vender mis productos de forma automática.",
    },
    turnos: {
      badge: "✓ Solución recomendada · Autogestión de Clientes",
      title: "Aplicación Web de Turnos, Reservas o Portal de Socios",
      desc: "Tus clientes o socios reservan horarios libres desde su celular, pagan señas o abonos, reciben recordatorios para no faltar y consultan su estado o ingresan con QR sin saturar tu teléfono.",
      step1: "Agenda en papel o WhatsApp colapsado coordinando horarios",
      step2: "App web con turnos online, padrón digital y recordatorios",
      step3: "Menos ausencias, cuotas al día y horas libres para vos",
      examples: "Ej: peluquerías, consultorios, gimnasios, canchas, academias, cabañas.",
      rubro: "Aplicación Web / Turnero / Portal de Socios",
      msg: "Hola! Necesito una aplicación web para automatizar turnos, reservas o control de socios/clientes.",
    },
    orden: {
      badge: "✓ Solución recomendada · Orden Operativo Total",
      title: "Sistema Interno de Gestión hecho 100% a tu Medida",
      desc: "Reemplazamos cuadernos y planillas desconectadas por un panel privado súper fácil de usar donde controlás stock, listas de precios, presupuestos en PDF, cuentas corrientes, caja diaria y empleados.",
      step1: "Datos repetidos en cuadernos y Excels donde se pierden números",
      step2: "Un único sistema pensado exactamente como trabaja tu negocio",
      step3: "Sabés cuánto ganás, qué falta reponer y quién debe en 1 clic",
      examples: "Ej: PyMEs, corralones, talleres mecánicos, comercios, fábricas, logística.",
      rubro: "Sistema de Gestión Interno a Medida",
      msg: "Hola! Quiero ordenar el control interno de mi negocio (stock, precios, caja o clientes) con un sistema a medida.",
    },
    idea: {
      badge: "✓ Solución recomendada · Desarrollo desde Hoja en Blanco",
      title: "Tu Propia Aplicación, Plataforma o Proyecto Especial",
      desc: "¿Tenés una idea para emprender o un flujo de trabajo muy particular que ningún programa estándar resuelve? Nos sentamos con vos, diseñamos las pantallas desde cero y construimos una primera versión real lista para crecer.",
      step1: "Tenés una gran idea pero no sabés cómo bajarla a tierra",
      step2: "Boceto visual + desarrollo a medida paso a paso con vos",
      step3: "Lanzás tu propio producto digital único y escalable",
      examples: "Ej: plataformas nuevas, startups, portales específicos, herramientas con IA.",
      rubro: "Idea Propia / Proyecto Especial desde Cero",
      msg: "Hola! Tengo una idea propia de aplicación/plataforma y me gustaría contarles de qué se trata para desarrollarla.",
    },
  };

  const advisorBtns = document.querySelectorAll("[data-advisor-key]");
  const advBadge = document.getElementById("adv-badge");
  const advTitle = document.getElementById("adv-title");
  const advDesc = document.getElementById("adv-desc");
  const advStep1 = document.getElementById("adv-step-1");
  const advStep2 = document.getElementById("adv-step-2");
  const advStep3 = document.getElementById("adv-step-3");
  const advExamples = document.getElementById("adv-examples");
  const advCtaBtn = document.getElementById("adv-cta-btn");

  advisorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-advisor-key");
      const data = advisorData[key];
      if (!data) return;

      advisorBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (advBadge) advBadge.textContent = data.badge;
      if (advTitle) advTitle.textContent = data.title;
      if (advDesc) advDesc.textContent = data.desc;
      if (advStep1) advStep1.textContent = data.step1;
      if (advStep2) advStep2.textContent = data.step2;
      if (advStep3) advStep3.textContent = data.step3;
      if (advExamples) advExamples.textContent = data.examples;
      if (advCtaBtn) {
        advCtaBtn.setAttribute("data-prefill-rubro", data.rubro);
        advCtaBtn.setAttribute("data-prefill-msg", data.msg);
      }
    });
  });

  // Botones rápidos (Quick Chips) en el formulario de contacto
  const quickTopicBtns = document.querySelectorAll("[data-quick-topic]");
  quickTopicBtns.forEach((chip) => {
    chip.addEventListener("click", () => {
      quickTopicBtns.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const topic = chip.getAttribute("data-quick-topic") || "";
      if (rubroInput) rubroInput.value = topic;
      if (mensajeInput && !mensajeInput.value.trim()) {
        if (topic.includes("asesoramiento")) {
          mensajeInput.value = "Hola! Todavía no sé exactamente qué herramienta necesito, me gustaría contarles cómo trabajo para que me orienten.";
        }
      }
      if (nombreInput && !nombreInput.value.trim()) {
        nombreInput.focus();
      } else if (mensajeInput) {
        mensajeInput.focus();
      }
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
