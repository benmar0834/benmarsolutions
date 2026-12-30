/**
 * BENMAR SOLUTIONS — Configuración centralizada
 * ============================================
 * Editá este archivo para actualizar rápidamente links,
 * correo electrónico, formulario, redes sociales y fotos
 * del equipo sin tocar el resto del código.
 */

window.BENMAR_CONFIG = {
  // Información de contacto general
  contact: {
    // Reemplazá por tu número con código de país (sin +, sin espacios ni guiones).
    // Ejemplo para Argentina: "5491112345678"
    whatsappNumber: "",
    whatsappMessage:
      "Hola Benmar Solutions! Vi su página web y me gustaría consultar por un proyecto digital a medida.",
    // Mientras whatsappNumber esté vacío, los botones usarán este link placeholder:
    whatsappFallbackHref: "#contacto",

    email: "contacto@benmarsolutions.com",
    instagramUrl: "#instagram", // Ej: "https://instagram.com/benmarsolutions"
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

  // Formulario de contacto (opcional)
  // Para conectarlo a Formspree, pegá tu endpoint acá, ej: "https://formspree.io/f/tu-id"
  // Si queda vacío y configurás whatsappNumber, enviará la consulta armada por WhatsApp.
  contactForm: {
    formspreeEndpoint: "",
  },

  // Año del footer
  copyrightYear: 2026,
};
