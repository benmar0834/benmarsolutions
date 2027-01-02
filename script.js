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
  // DEMO: Panel de cobros de un centro de entrenamiento deportivo
  // =========================================================================
  // La gracia de la demo es una sola: un cobro puede estar *registrado*
  // (alguien lo cargó) sin estar *verificado* (se confirmó contra el banco).
  // El resultado del mes se calcula sobre lo verificado, no sobre lo cargado.
  // --- Grupo de pestañas genérico ------------------------------------------
  // Recibe la raíz donde buscar, así cada sistema maneja su propio menú y no
  // se pisan entre ellos cuando hay varios en la misma página.
  function montarGrupo(raiz, attrTab, attrVista, alCambiar) {
    const tabs = Array.prototype.slice.call(
      raiz.querySelectorAll("[" + attrTab + "]")
    );
    const vistas = Array.prototype.slice.call(
      raiz.querySelectorAll("[" + attrVista + "]")
    );
    if (!tabs.length || !vistas.length) return;

    function mostrar(clave) {
      let elegida = null;
      tabs.forEach((t) => {
        const activa = t.getAttribute(attrTab) === clave;
        t.classList.toggle("on", activa);
        t.setAttribute("aria-selected", String(activa));
        if (activa) elegida = t;
      });
      vistas.forEach((v) => {
        const activa = v.getAttribute(attrVista) === clave;
        v.classList.toggle("on", activa);
        if (activa) v.removeAttribute("hidden");
        else v.setAttribute("hidden", "");
      });
      if (alCambiar && elegida) alCambiar(elegida, clave);
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => mostrar(tab.getAttribute(attrTab)));
      tab.addEventListener("keydown", (e) => {
        let destino = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") destino = i + 1;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") destino = i - 1;
        if (destino === null) return;
        e.preventDefault();
        const siguiente = tabs[(destino + tabs.length) % tabs.length];
        siguiente.focus();
        siguiente.click();
      });
    });
  }

  // --- Selector de sistema (las pestañas de arriba de la ventana) ----------
  const barraTitulo = document.getElementById("demo-window-title");
  const selectorSistemas = document.querySelector(".sys-tabs");

  if (selectorSistemas) {
    montarGrupo(
      document,
      "data-sys-tab",
      "data-sys-view",
      function (tab) {
        const titulo = tab.getAttribute("data-sys-title");
        if (barraTitulo && titulo) barraTitulo.textContent = titulo;
      }
    );
  }

  // --- Menú interno de cada sistema ----------------------------------------
  const panelesSistema = document.querySelectorAll(".sys-panel");

  if (panelesSistema.length) {
    panelesSistema.forEach((panel) => {
      montarGrupo(panel, "data-sp-tab", "data-sp-view");
    });
  } else {
    montarGrupo(document, "data-sp-tab", "data-sp-view");
  }

  const spRows = document.getElementById("sp-rows");

  if (spRows) {
    const elVerificado = document.getElementById("sp-verificado");
    const elResultado = document.getElementById("sp-resultado");
    const elPendNota = document.getElementById("sp-pendiente-nota");
    const elQuedan = document.getElementById("sp-quedan");
    const elVacio = document.getElementById("sp-empty");

    const REGISTRADO = 4812000;
    const GASTOS = 468400;
    let verificado = 3290000;

    function pintar() {
      const pendiente = REGISTRADO - verificado;
      const quedan = spRows.querySelectorAll(".sp-row:not(.done)").length;

      if (elVerificado) elVerificado.textContent = formatARS(verificado);
      if (elResultado) elResultado.textContent = formatARS(verificado - GASTOS);
      if (elQuedan) elQuedan.textContent = String(quedan);

      if (elPendNota) {
        elPendNota.textContent = pendiente > 0
          ? `${formatARS(pendiente)} todavía por verificar`
          : "Todo verificado contra el banco";
      }

      if (elVacio) {
        if (quedan === 0) elVacio.removeAttribute("hidden");
        else elVacio.setAttribute("hidden", "");
      }
    }

    spRows.addEventListener("click", (e) => {
      const btn = e.target.closest(".sp-verify");
      if (!btn) return;

      const fila = btn.closest(".sp-row");
      if (!fila || fila.classList.contains("done")) return;

      const monto = parseInt(fila.getAttribute("data-monto"), 10) || 0;
      const quien = fila.querySelector(".sp-who strong");

      verificado += monto;
      fila.classList.add("done");
      btn.textContent = "Verificado";
      btn.disabled = true;

      pintar();
      showDemoToast(
        `${quien ? quien.textContent : "Cobro"}: ${formatARS(monto)} verificado. ` +
        `El resultado del mes se recalculó solo.`
      );
    });

    pintar();
  }

  // =========================================================================
  // Navegación por pestañas de las demos chicas
  // =========================================================================

  montarGrupo(document, "data-tn-tab", "data-tn-view");
  montarGrupo(document, "data-ld-tab", "data-ld-view");

  // =========================================================================
  // DEMO: Tienda online con stock sincronizado
  // =========================================================================
  // Lo que muestra: el stock baja al sumar al carrito, no al pagar. Cuando
  // un talle llega a cero el botón se bloquea solo, que es lo que evita
  // vender algo que ya no está.
  // --- Tienda: catálogo, carrito y costo de envío --------------------------
  // El carrito es de verdad: lo que se agrega sale del stock que ve el
  // cliente, y el envío se recalcula contra el mínimo de envío sin cargo.
  const tdaProductos = document.getElementById("tda-products");

  if (tdaProductos) {
    const ENVIO_SIN_CARGO_DESDE = 120000;
    const COSTO_ENVIO = { domicilio: 9800, sucursal: 6400, retiro: 0 };

    const elBadge = document.getElementById("tda-badge");
    const elNota = document.getElementById("tda-note");
    const elLista = document.getElementById("tda-cart-list");
    const elVacio = document.getElementById("tda-cart-empty");
    const elCuenta = document.getElementById("tda-cart-count");
    const elSubtotal = document.getElementById("tda-subtotal");
    const elEnvio = document.getElementById("tda-envio");
    const elTotal = document.getElementById("tda-total");
    const elNotaEnvio = document.getElementById("tda-ship-note");
    const botonesEnvio = document.querySelectorAll("[data-envio]");

    const carrito = [];
    let entrega = "domicilio";

    function unidades() {
      return carrito.reduce((n, it) => n + it.cantidad, 0);
    }

    function subtotal() {
      return carrito.reduce((n, it) => n + it.precio * it.cantidad, 0);
    }

    function costoEnvio() {
      if (!carrito.length) return 0;
      if (entrega === "retiro") return 0;
      return subtotal() >= ENVIO_SIN_CARGO_DESDE ? 0 : COSTO_ENVIO[entrega];
    }

    function pintarCarrito() {
      const sub = subtotal();
      const envio = costoEnvio();
      const n = unidades();

      if (elBadge) elBadge.textContent = "Carrito · " + n;
      if (elCuenta) {
        elCuenta.textContent = n === 0
          ? "vacío"
          : n + (n === 1 ? " producto" : " productos");
      }
      if (elSubtotal) elSubtotal.textContent = formatARS(sub);
      if (elEnvio) {
        elEnvio.textContent = carrito.length && envio === 0 && entrega !== "retiro"
          ? "sin cargo"
          : formatARS(envio);
      }
      if (elTotal) elTotal.textContent = formatARS(sub + envio);
      if (elVacio) {
        if (carrito.length) elVacio.setAttribute("hidden", "");
        else elVacio.removeAttribute("hidden");
      }

      if (elNotaEnvio) {
        if (!carrito.length) {
          elNotaEnvio.textContent = "Desde " + formatARS(ENVIO_SIN_CARGO_DESDE) +
            " el envío va sin cargo.";
        } else if (entrega === "retiro") {
          elNotaEnvio.textContent = "Retirás por el local, así que no se cobra envío.";
        } else if (sub >= ENVIO_SIN_CARGO_DESDE) {
          elNotaEnvio.textContent = "Pasaste " + formatARS(ENVIO_SIN_CARGO_DESDE) +
            ": el envío va sin cargo.";
        } else {
          elNotaEnvio.textContent = "Te faltan " +
            formatARS(ENVIO_SIN_CARGO_DESDE - sub) + " para el envío sin cargo.";
        }
      }

      if (!elLista) return;
      elLista.innerHTML = carrito.map((it) =>
        '<li class="shop-line" data-nombre="' + it.nombre + '">' +
          '<span class="shop-line-img">' + it.sigla + "</span>" +
          '<span class="shop-line-name"><b>' + it.nombre + "</b>" +
            "<small>" + it.cantidad + " × " + formatARS(it.precio) + "</small></span>" +
          '<span class="shop-line-total">' + formatARS(it.precio * it.cantidad) + "</span>" +
          '<button type="button" class="shop-line-del" aria-label="Quitar ' + it.nombre + '">×</button>' +
        "</li>"
      ).join("");
    }

    function pintarStock(card) {
      const queda = parseInt(card.getAttribute("data-stock"), 10) || 0;
      const etiqueta = card.querySelector(".sp-prod-stock");
      const btn = card.querySelector(".sp-prod-btn");

      if (etiqueta) {
        etiqueta.innerHTML = queda === 0
          ? '<i data-stock-num>0</i> sin stock'
          : '<i data-stock-num>' + queda + "</i> en stock";
        etiqueta.classList.toggle("agotado", queda === 0);
      }
      if (btn) {
        btn.disabled = queda === 0;
        btn.textContent = queda === 0 ? "Sin stock" : "Agregar";
      }
      if (elNota) {
        const agotados = tdaProductos.querySelectorAll('.sp-product[data-stock="0"]').length;
        elNota.textContent = agotados > 1
          ? "Dos productos agotados. El que entra ahora ni los puede intentar."
          : "El número que ve el cliente es el que hay. El que llega último a la remera que queda no la puede comprar igual.";
      }
    }

    // Agregar al carrito
    tdaProductos.addEventListener("click", (e) => {
      const btn = e.target.closest(".sp-prod-btn");
      if (!btn || btn.disabled) return;

      const card = btn.closest(".sp-product");
      if (!card) return;

      const stock = parseInt(card.getAttribute("data-stock"), 10) || 0;
      if (stock <= 0) return;

      const nombre = card.getAttribute("data-nombre") || "Producto";
      const precio = parseInt(card.getAttribute("data-precio"), 10) || 0;
      const sigla = (card.querySelector(".sp-prod-img") || {}).textContent || "";

      card.setAttribute("data-stock", String(stock - 1));
      pintarStock(card);

      const item = carrito.filter((it) => it.nombre === nombre)[0];
      if (item) item.cantidad += 1;
      else carrito.push({ nombre: nombre, precio: precio, cantidad: 1, sigla: sigla.trim() });

      pintarCarrito();
      showDemoToast(
        nombre + ": 1 unidad reservada. Quedan " + (stock - 1) + " a la venta."
      );
    });

    // Quitar del carrito: la unidad vuelve al stock
    if (elLista) {
      elLista.addEventListener("click", (e) => {
        const btn = e.target.closest(".shop-line-del");
        if (!btn) return;

        const fila = btn.closest(".shop-line");
        const nombre = fila ? fila.getAttribute("data-nombre") : null;
        if (!nombre) return;

        const i = carrito.map((it) => it.nombre).indexOf(nombre);
        if (i < 0) return;

        const devueltas = carrito[i].cantidad;
        carrito.splice(i, 1);

        const card = tdaProductos.querySelector('.sp-product[data-nombre="' + nombre + '"]');
        if (card) {
          const stock = parseInt(card.getAttribute("data-stock"), 10) || 0;
          card.setAttribute("data-stock", String(stock + devueltas));
          pintarStock(card);
        }

        pintarCarrito();
        showDemoToast(nombre + ": sacado del carrito. El stock vuelve al catálogo.");
      });
    }

    // Forma de entrega
    botonesEnvio.forEach((btn) => {
      btn.addEventListener("click", () => {
        entrega = btn.getAttribute("data-envio");
        botonesEnvio.forEach((b) => b.classList.toggle("on", b === btn));
        pintarCarrito();
      });
    });

    // Categorías del catálogo
    const tdaCats = document.getElementById("tda-cats");
    if (tdaCats) {
      tdaCats.addEventListener("click", (e) => {
        const btn = e.target.closest(".shop-cat");
        if (!btn) return;

        const cat = btn.getAttribute("data-cat");
        tdaCats.querySelectorAll(".shop-cat").forEach((b) => {
          b.classList.toggle("on", b === btn);
        });
        tdaProductos.querySelectorAll(".sp-product").forEach((card) => {
          const visible = cat === "todo" || card.getAttribute("data-cat") === cat;
          if (visible) card.removeAttribute("hidden");
          else card.setAttribute("hidden", "");
        });
      });
    }

    pintarCarrito();
  }

  // --- Sitio: alternar entre ancho de escritorio y de celular --------------
  const marcoSitio = document.getElementById("site-frame");

  if (marcoSitio) {
    const botones = document.querySelectorAll("[data-site-width]");
    botones.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ancho = btn.getAttribute("data-site-width");
        marcoSitio.classList.toggle("angosto", ancho === "angosto");
        botones.forEach((b) => b.classList.toggle("on", b === btn));
      });
    });
  }

  // =========================================================================
  // DEMO: Consultas de una landing, con el origen identificado
  // =========================================================================
  const ldSources = document.getElementById("ld-sources");

  if (ldSources) {
    const ldList = document.getElementById("ld-list");
    const ldTotal = document.getElementById("ld-total");
    const totales = { todas: 24, instagram: 11, google: 8, referido: 5 };

    ldSources.addEventListener("click", (e) => {
      const btn = e.target.closest(".wd-source");
      if (!btn) return;

      const fuente = btn.getAttribute("data-fuente");

      ldSources.querySelectorAll(".wd-source").forEach((b) => {
        b.classList.toggle("on", b === btn);
      });

      if (ldList) {
        ldList.querySelectorAll(".wd-lead").forEach((li) => {
          const visible = fuente === "todas" || li.getAttribute("data-fuente") === fuente;
          if (visible) li.removeAttribute("hidden");
          else li.setAttribute("hidden", "");
        });
      }

      if (ldTotal && totales[fuente] !== undefined) {
        ldTotal.textContent = String(totales[fuente]);
      }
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
