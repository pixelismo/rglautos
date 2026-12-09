// Configuración centralizada por agencia para el selector por URL (?cliente=<slug>)
// El parámetro de la URL solo se usa como clave de búsqueda contra este catálogo local.
// Nunca se inyecta ni se muestra el valor de la URL directamente en el DOM.

const AGENCIAS_CONFIG = {
  default: {
    slug: "default",
    nombre: "RGL Cars Automotores",
    nombreCorto: "RGL Cars",
    iniciales: "RGL",
    logo: "logo.svg",
    icono: "icono.png",
    whatsapp: {
      numero: "5492966680024",
      display: "2966-680024"
    },
    direcciones: [
      "Río Gallegos, Santa Cruz (CP 9400). Asesoramiento y entrega inmediata en toda la provincia."
    ],
    horarios: "Lunes a Viernes de 09:00 a 19:30 hs · Sábados de 09:30 a 13:30 hs. Atención personalizada.",
    home: {
      titular: "Encontrá tu próximo auto en Río Gallegos",
      subtitulo: "Flota seleccionada para la estepa y rutas patagónicas. Unidades 0km y usados verificados con financiación directa Banco Nación.",
      tiraFinanciacionBadge: "Alianza Bancaria Oficial",
      tiraFinanciacion: "Financiación hasta 100% con Banco Nación",
      tiraFinanciacionDesc: "Adquirí tu nuevo vehículo con la línea de crédito más conveniente de la región. Tramitación directa en Río Gallegos con entrega inmediata y aceptación de permuta."
    },
    financiacion: {
      nombre: "Financiación Banco Nación",
      etiquetaCorta: "BNA",
      tna: 46,
      plazos: [12, 24, 36, 48, 60],
      plazoDefault: 48,
      porcentajeMaximo: 50,
      opciones: [
        { id: "bna", nombre: "Banco Nación", tna: 46, nota: "Tasa general préstamos personales / prendarios" },
        { id: "bna-cliente", nombre: "Banco Nación (Cliente)", tna: 36, nota: "Tasa preferencial para haberes en BNA" },
        { id: "frances", nombre: "BBVA Francés", tna: 42, nota: "Crédito prendario automotores" },
        { id: "santander", nombre: "Banco Santander", tna: 47, nota: "Crédito automotor cuota fija" },
        { id: "santacruz", nombre: "Banco Santa Cruz", tna: 47, nota: "Línea provincial Santa Cruz" }
      ]
    }
  },

  lemans: {
    slug: "lemans",
    nombre: "Le Mans Automotores",
    nombreCorto: "Le Mans",
    iniciales: "LM",
    logo: null,
    icono: null,
    whatsapp: {
      numero: "5492966326032",
      display: "2966 32-60-32"
    },
    direcciones: [
      "Vélez Sarsfield 346",
      "Sarmiento esq. Avellaneda, Río Gallegos"
    ],
    horarios: "Lun–Vie 9:00–13:00 y 15:00–20:00; Sáb 10:00–13:00",
    home: {
      titular: "Encontrá tu próximo auto en Río Gallegos",
      subtitulo: "Flota seleccionada para la estepa y rutas patagónicas. Unidades 0km y usados verificados con financiación propia hasta 12 meses.",
      tiraFinanciacionBadge: "Financiación Directa",
      tiraFinanciacion: "Financiación propia hasta 12 meses",
      tiraFinanciacionDesc: "Adquirí tu nuevo vehículo con financiación propia de Le Mans Automotores hasta 12 cuotas fijas. Tramitación directa en Río Gallegos y aceptación de permuta."
    },
    financiacion: {
      nombre: "Financiación propia",
      etiquetaCorta: "Financiación propia",
      tna: 46,
      plazos: [3, 6, 9, 12],
      plazoDefault: 12,
      porcentajeMaximo: 50,
      opciones: [
        { id: "propia", nombre: "Financiación propia Le Mans", tna: 46, nota: "Financiación directa de agencia hasta 12 cuotas fijas" }
      ]
    }
  },
  frasa: {
    slug: "frasa",
    nombre: "Frasa Automotores",
    nombreCorto: "Frasa",
    iniciales: "FA",
    logo: null,
    icono: null,
    whatsapp: {
      numero: "5492966626666",
      display: "2966 62-66-66"
    },
    direcciones: [
      "Sureda 56, Río Gallegos" // TODO confirmar: en Instagram figura Sureda 72
    ],
    horarios: "Lun–Vie 9:00–13:00 y 15:00–20:00; Sáb 10:00–13:00", // TODO confirmar horarios de Frasa
    home: {
      titular: "Encontrá tu próximo auto en Río Gallegos",
      subtitulo: "Unidades seleccionadas y verificadas, con financiación propia y permuta.",
      tiraFinanciacionBadge: "Financiación Directa",
      tiraFinanciacion: "Financiación propia y permuta",
      tiraFinanciacionDesc: "Adquirí tu nuevo vehículo con financiación propia de Frasa Automotores. Tramitación directa en Río Gallegos y aceptación de permuta."
    },
    financiacion: {
      nombre: "Financiación propia",
      etiquetaCorta: "Financiación propia",
      tna: 46, // TODO confirmar
      plazos: [3, 6, 9, 12], // TODO confirmar
      plazoDefault: 12,
      porcentajeMaximo: 50, // TODO confirmar
      opciones: [
        { id: "propia", nombre: "Financiación propia Frasa", tna: 46, nota: "Financiación directa de agencia" }
      ]
    }
  }
};

/**
 * Resuelve la configuración de agencia a partir del parámetro ?cliente=<slug>.
 * Si no existe el parámetro o no coincide con una clave válida de AGENCIAS_CONFIG,
 * devuelve siempre la ficha genérica (AGENCIAS_CONFIG.default).
 */
function resolveActiveAgency() {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawSlug = params.get("cliente");
    if (typeof rawSlug === "string") {
      const normalized = rawSlug.trim().toLowerCase();
      if (normalized && Object.prototype.hasOwnProperty.call(AGENCIAS_CONFIG, normalized)) {
        return AGENCIAS_CONFIG[normalized];
      }
    }
  } catch (e) {
    // Fallback seguro a la ficha genérica
  }
  return AGENCIAS_CONFIG.default;
}

const ACTIVE_AGENCY = resolveActiveAgency();
