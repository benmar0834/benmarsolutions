/**
 * BENMAR SOLUTIONS — Configuración centralizada
 * ============================================
 * Editá este archivo para actualizar rápidamente links,
 * correo electrónico, redes sociales, fotos del equipo y
 * casos del portafolio sin tocar el resto del código.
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
    whatsappFallbackHref: "#whatsapp",

    email: "contacto@benmarsolutions.com",
    instagramUrl: "#instagram", // Ej: "https://instagram.com/benmarsolutions"
    linkedinUrl: "#linkedin",   // Ej: "https://linkedin.com/company/benmarsolutions"
    locationLabel: "Modalidad remota · Toda Argentina",
  },

  // Fotos del equipo fundador (opcional)
  // Dejá "" para mostrar el placeholder profesional con iniciales.
  // Para usar fotos reales, guardalas en /assets y escribí la ruta, ej: "assets/marcos.jpg"
  teamPhotos: {
    marcos: "assets/marcos.jpg",
    marianela: "assets/marianela.jpg",
  },

  // Año del footer
  copyrightYear: 2026,
};
