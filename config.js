/**
 * BENMAR SOLUTIONS — Configuración centralizada
 * ============================================
 * Editá este archivo para actualizar rápidamente links,
 * correo electrónico, formulario, redes sociales y fotos
 * del equipo sin tocar el resto del código.
 */

window.BENMAR_CONFIG = {
  // Información de contacto
  contact: {
    // Reemplazá por tu número con código de país (sin +, sin espacios ni guiones).
    // Ejemplo para Argentina: "5491112345678"
    whatsappNumber: "",
    whatsappMessage:
      "Hola Benmar Solutions, quiero pedir un diagnóstico sin compromiso para ordenar la gestión de mi negocio.",
    // Mientras whatsappNumber esté vacío, los botones usarán este link placeholder:
    whatsappFallbackHref: "#contacto",

    email: "contacto@benmarsolutions.com",
    instagramUrl: "#instagram", // Ej: "https://instagram.com/benmarsolutions"
    linkedinUrl: "#linkedin",   // Ej: "https://linkedin.com/company/benmarsolutions"
    locationLabel: "Modalidad remota · Toda Argentina",
  },

  // Formulario de contacto (opcional)
  // Para conectarlo a Formspree, pegá tu endpoint acá, ej: "https://formspree.io/f/tu-id"
  // Si queda vacío y configurás whatsappNumber, enviará la consulta armada por WhatsApp.
  contactForm: {
    formspreeEndpoint: "",
  },

  // Fotos del equipo fundador (opcional)
  // Dejá "" para mostrar los avatares diferenciados (#0F2942 / #009B8D).
  // Para usar fotos reales, guardalas en /assets y escribí la ruta, ej: "assets/marcos.jpg"
  teamPhotos: {
    marcos: "assets/marcos.jpg",
    marianela: "assets/marianela.jpg",
  },

  // Año del footer
  copyrightYear: 2026,
};
