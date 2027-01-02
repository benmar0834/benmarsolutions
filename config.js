/**
 * BENMAR SOLUTIONS — Configuración centralizada
 * ============================================
 * Editá este archivo para actualizar rápidamente links,
 * correo electrónico, formulario, redes sociales y fotos
 * del equipo sin tocar el resto del código.
 */

window.BENMAR_CONFIG = {
  // =========================================================================
  // AGENDA DE REUNIONES (Cal.com) — CANAL PRINCIPAL
  // =========================================================================
  // Este es el botón principal de toda la página. Para activarlo:
  //   1. Entrá a https://cal.com/signup (gratis, sin tarjeta)
  //   2. Elegí tu usuario, por ejemplo "benmar"
  //   3. Creá un tipo de evento de 20 min, por ejemplo "diagnostico"
  //   4. Pegá acá el usuario y el slug del evento
  // Mientras 'username' esté vacío, los botones llevan al formulario de abajo
  // (nunca quedan rotos ni muestran mensajes de configuración al visitante).
  scheduling: {
    username: "", // Ej: "benmar"
    eventSlug: "diagnostico-20min",
    label: "Agendar reunión de 20 min",
  },

  // Información de contacto general
  contact: {
    // -----------------------------------------------------------------
    // WHATSAPP — desactivado, y el número NO está en este archivo
    // -----------------------------------------------------------------
    // IMPORTANTE: este archivo se sirve público. Cualquiera puede abrir
    // https://benmarsolutions.com/config.js y leer lo que haya acá dentro.
    // No existe forma de publicar un botón de WhatsApp clickeable sin
    // publicar el número: el link wa.me/<numero> tiene que viajar al
    // navegador sí o sí. Partirlo en pedazos no sirve, porque los pedazos
    // quedan igual de visibles y en orden.
    //
    // Por eso, mientras esté desactivado, el número directamente no se
    // guarda en el repositorio. Los canales públicos son Cal.com (que no
    // expone ningún teléfono) y el formulario por email.
    //
    // Si algún día aceptás el riesgo de spam:
    //   1. exposeWhatsApp: true
    //   2. whatsappParts: ["549", "11", "XXXX", "XXXX"]  <- tu número
    //   3. Antes de publicarlo, en WhatsApp revisá
    //      Configuración > Privacidad: foto de perfil, info, estados y
    //      "quién puede agregarme a grupos" en Mis contactos.
    //      Eso es lo que realmente evita que usen el número para otra cosa.
    exposeWhatsApp: false,

    whatsappParts: [],

    whatsappMessage:
      "Hola Benmar Solutions! Vi su página web y me gustaría consultar por un proyecto digital a medida.",

    email: "contacto@benmarsolutions.com",
    instagramUrl: "", // Vacío = no se muestra el link. Ej: "https://instagram.com/benmarsolutions"
    linkedinUrl: "https://www.linkedin.com/in/benmar0834/",
    locationLabel: "Modalidad 100% remota · Toda Argentina",
  },

  // Perfiles de LinkedIn de los co-fundadores
  founders: {
    marcos: {
      name: "Marcos Benítez",
      linkedinUrl: "https://www.linkedin.com/in/benmar0834/",
      mainPhoto: "assets/marcos-aws.jpg",
      gallery: [
        {
          src: "assets/marcos-aws.jpg",
          label: "En AWS Argentina",
          caption: "Marcos Benítez — Jefe de Seguridad Física (Team Leader) en AWS Argentina.",
        },
        {
          src: "assets/marcos-office.jpg",
          label: "Día a día",
          caption: "Liderazgo de equipos, cultura tecnológica y estándares globales.",
        },
        {
          src: "assets/marcos-viaje.jpg",
          label: "Viajes & Naturaleza",
          caption: "Recorriendo paisajes de Argentina — pasión por viajar y desconectar al aire libre.",
        },
      ],
    },
    marianela: {
      name: "Marianela Benítez",
      nickname: "Mona",
      linkedinUrl: "https://www.linkedin.com/in/marianela-benitez/",
      mainPhoto: "assets/marianela.jpg",
    },
    familyPhoto: {
      src: "assets/familia-benitez.jpg",
      caption: "Cinco hermanos y una misma base de valores: unión, palabra cumplida y trabajo en equipo.",
    },
  },

  // =========================================================================
  // FORMULARIO DE CONTACTO
  // =========================================================================
  // Orden de envío que usa script.js:
  //   1. Si hay formspreeEndpoint -> lo manda por POST y te llega al mail.
  //   2. Si no, abre el cliente de correo del visitante con todo pre-escrito
  //      hacia contact.email (siempre funciona, sin backend).
  // Nunca se descarta un mensaje en silencio.
  //
  // Para recibirlas directo sin abrir el cliente de correo:
  //   https://formspree.io -> plan gratis -> pegá el endpoint acá.
  contactForm: {
    formspreeEndpoint: "",
  },

  // Año del footer
  copyrightYear: 2026,
};
