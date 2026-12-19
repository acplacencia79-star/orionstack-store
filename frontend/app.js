/**
 * ============================================================================
 * LÓGICA DE TIENDA CATÁLOGO CONTRAENTREGA — PERÚ (COMPATIBLE CON ALICLIK)
 * ============================================================================
 * Archivo único de JavaScript (app.js) comentado por bloques en español.
 *
 * CÓMO PERSONALIZAR PARA TUS PRODUCTOS:
 *   1. Reemplaza WEBHOOK_URL con tu endpoint real (Make, n8n, Zapier o Aliclik).
 *   2. Edita, agrega o quita objetos dentro de CATALOGO_PRODUCTOS.
 *      La grilla, categorías, buscador, modal de detalle, carrito y JSON del
 *      webhook se actualizarán automáticamente.
 * ============================================================================
 */

/* ==========================================================================
   1. CONFIGURACIÓN PRINCIPAL Y CATÁLOGO DE PRODUCTOS (EDITA ESTA SECCIÓN)
   ========================================================================== */

/**
 * URL del Webhook que recibirá cada pedido en formato JSON mediante fetch() POST.
 * Ejemplo: "https://n8n.orionstack.tech/webhook/tu-endpoint"
 */
const WEBHOOK_URL = "https://hook.us1.make.com/REEMPLAZA_CON_TU_WEBHOOK";

/**
 * Descuentos automáticos por volumen (paquetes 1x / 2x / 3x) aplicados a cada producto.
 * Puedes ajustar los porcentajes según el margen de tus productos.
 */
const REGLAS_PAQUETE = {
  1: { etiqueta: "1 ud (Individual)", descuentoPct: 0 },
  2: { etiqueta: "2 uds (Pack Dúo -10%)", descuentoPct: 10 },
  3: { etiqueta: "3+ uds (Pack Familiar -18%)", descuentoPct: 18 },
};

/**
 * CATÁLOGO DE PRODUCTOS EDITABLE
 * Agrega nuevos productos copiando cualquiera de estos objetos.
 * - sku: código interno o referencia de proveedor.
 * - categoria: genera automáticamente las pestañas de filtro del catálogo.
 * - galeria: opcional, permite mostrar varias fotos dentro del modal de detalle.
 */
const CATALOGO_PRODUCTOS = [
  {
    id: "lumabox-mini",
    sku: "ALC-PROJ-01",
    nombre: "Proyector Portátil HD — LumaBox Mini",
    categoria: "Tecnología",
    resumen: "Pantalla de hasta 120 pulgadas con Wi-Fi, HDMI, altavoz y trípode incluido.",
    descripcion:
      "Convierte cualquier pared clara en tu sala de cine personal en 30 segundos. Se conecta directo a tu celular Android o iPhone, laptop o memoria USB sin cables complejos.",
    beneficios: [
      "Proyección regulable de 40\" a 120\" con enfoque de precisión",
      "Conexión Wi-Fi directa, entrada HDMI y puerto USB",
      "Incluye control remoto, cable de poder y trípode de escritorio",
    ],
    precio: 159.0,
    precioAnterior: 219.0,
    calificacion: "4.9",
    resenas: 248,
    imagen: "./assets/images/hero_lumabox_projector_1796780109527.jpg",
    galeria: [
      "./assets/images/hero_lumabox_projector_1796780109527.jpg",
      "./assets/images/lifestyle_lumabox_cinema_1796780109454.jpg",
      "./assets/images/detail_lumabox_kit_1796780110572.jpg",
    ],
  },
  {
    id: "pulsecare-cervical",
    sku: "ALC-WELL-02",
    nombre: "Masajeador Cervical Inteligente PulseCare",
    categoria: "Bienestar",
    resumen: "Alivia la tensión de cuello y hombros con calor suave y 6 modos de pulso.",
    descripcion:
      "Diseñado para quienes pasan horas frente a la computadora o manejando. Su diseño inalámbrico ultraligero aplica masaje de baja frecuencia con compresa térmica regulable.",
    beneficios: [
      "6 modos de masaje y 15 niveles de intensidad ajustables",
      "Función de calor relajante de encendido rápido",
      "Batería recargable USB-C con hasta 10 sesiones por carga",
    ],
    precio: 119.0,
    precioAnterior: 169.0,
    calificacion: "4.9",
    resenas: 192,
    imagen: "./assets/images/prod_masajeador_cervical_1796797844919.jpg",
  },
  {
    id: "freshgo-blender",
    sku: "ALC-HOME-03",
    nombre: "Licuadora Portátil USB-C FreshGo 500ml",
    categoria: "Hogar",
    resumen: "Prepara batidos y jugos naturales en 35 segundos donde estés, sin enchufes.",
    descripcion:
      "Vaso resistente libre de BPA con 6 cuchillas de acero inoxidable capaces de triturar fruta congelada y hielo pequeño. Ideal para oficina, gimnasio o viajes.",
    beneficios: [
      "6 cuchillas de acero inoxidable de alta velocidad",
      "Capacidad de 500 ml con asa integrada y cierre antiderrame",
      "Se limpia sola en 10 segundos con agua y una gota de jabón",
    ],
    precio: 89.0,
    precioAnterior: 129.0,
    calificacion: "4.8",
    resenas: 164,
    imagen: "./assets/images/prod_licuadora_portatil_1796797845234.jpg",
  },
  {
    id: "silkair-5en1",
    sku: "ALC-BEAU-04",
    nombre: "Cepillo Moldeador de Aire 5 en 1 SilkAir",
    categoria: "Cuidado Personal",
    resumen: "Seca, alisa, da volumen y crea ondas suaves con 5 cabezales intercambiables.",
    descripcion:
      "Peinado con acabado de salón desde casa cuidando el brillo del cabello. Incluye secador concentrador, cepillos voluminizadores y rizador con control de temperatura.",
    beneficios: [
      "5 cabezales desmontables para distintos estilos en minutos",
      "3 niveles de temperatura con flujo de aire uniforme",
      "Cable giratorio 360° que evita enredos durante el uso",
    ],
    precio: 139.0,
    precioAnterior: 199.0,
    calificacion: "4.9",
    resenas: 141,
    imagen: "./assets/images/prod_cepillo_moldeador_1796797846268.jpg",
  },
  {
    id: "turboclean-auto",
    sku: "ALC-HOME-05",
    nombre: "Aspiradora de Mano Inalámbrica TurboClean",
    categoria: "Hogar",
    resumen: "Potente succión compacta para auto, teclados, sillones y rincones difíciles.",
    descripcion:
      "Mantén tu vehículo y escritorio impecables sin sacar aspiradoras pesadas. Cuenta con filtro HEPA lavable, carga USB-C y dos boquillas de precisión.",
    beneficios: [
      "Diseño inalámbrico compacto que cabe en la guantera",
      "Filtro HEPA lavable reutilizable con depósito fácil de vaciar",
      "Incluye boquilla estrecha y cepillo para tapicería",
    ],
    precio: 99.0,
    precioAnterior: 139.0,
    calificacion: "4.8",
    resenas: 118,
    imagen: "./assets/images/prod_aspiradora_auto_1796797848592.jpg",
  },
  {
    id: "auradesk-led",
    sku: "ALC-TECH-06",
    nombre: "Lámpara LED Plegable con Carga Inalámbrica",
    categoria: "Tecnología",
    resumen: "Iluminación regulable sin parpadeo + base de carga inalámbrica para celular.",
    descripcion:
      "Optimiza tu escritorio o mesa de noche combinando luz cálida/fría que cuida la vista y cargador inalámbrico rápido integrado en la base.",
    beneficios: [
      "3 tonos de luz (cálida, neutra y fría) con brillo táctil",
      "Base de carga inalámbrica compatible con Android y iPhone",
      "Brazo articulado plegable de acabado mate minimalista",
    ],
    precio: 109.0,
    precioAnterior: 149.0,
    calificacion: "4.9",
    resenas: 97,
    imagen: "./assets/images/prod_lampara_escritorio_1796797847928.jpg",
  },
];

/* ==========================================================================
   2. DICCIONARIO DE DEPARTAMENTOS Y DISTRITOS DEL PERÚ (CASCADA UBIGEO)
   ========================================================================== */
const UBIGEO_PERU = {
  Lima: [
    "Ancón",
    "Ate",
    "Barranco",
    "Breña",
    "Carabayllo",
    "Chaclacayo",
    "Chorrillos",
    "Cieneguilla",
    "Comas",
    "El Agustino",
    "Independencia",
    "Jesús María",
    "La Molina",
    "La Victoria",
    "Lima (Cercado)",
    "Lince",
    "Los Olivos",
    "Lurigancho-Chosica",
    "Lurín",
    "Magdalena del Mar",
    "Miraflores",
    "Pachacámac",
    "Pucusana",
    "Pueblo Libre",
    "Puente Piedra",
    "Punta Hermosa",
    "Punta Negra",
    "Rímac",
    "San Bartolo",
    "San Borja",
    "San Isidro",
    "San Juan de Lurigancho",
    "San Juan de Miraflores",
    "San Luis",
    "San Martín de Porres",
    "San Miguel",
    "Santa Anita",
    "Santa María del Mar",
    "Santa Rosa",
    "Santiago de Surco",
    "Surquillo",
    "Villa El Salvador",
    "Villa María del Triunfo",
    "Barranca",
    "Cañete",
    "Huaral",
    "Huacho",
  ],
  Callao: [
    "Bellavista",
    "Callao (Cercado)",
    "Carmen de la Legua Reynoso",
    "La Perla",
    "La Punta",
    "Mi Perú",
    "Ventanilla",
  ],
  Arequipa: [
    "Arequipa (Cercado)",
    "Alto Selva Alegre",
    "Cayma",
    "Cerro Colorado",
    "Jacobo Hunter",
    "José Luis Bustamante y Rivero",
    "Mariano Melgar",
    "Miraflores",
    "Paucarpata",
    "Socabaya",
    "Yanahuara",
  ],
  "La Libertad": [
    "Trujillo",
    "El Porvenir",
    "Florencia de Mora",
    "Huanchaco",
    "La Esperanza",
    "Laredo",
    "Moche",
    "Salaverry",
    "Víctor Larco Herrera",
    "Chepén",
    "Pacasmayo",
  ],
  Piura: [
    "Piura",
    "Castilla",
    "Catacaos",
    "Veintiséis de Octubre",
    "Sullana",
    "Talara",
    "Paita",
    "Chulucanas",
  ],
  Lambayeque: [
    "Chiclayo",
    "José Leonardo Ortiz",
    "La Victoria",
    "Pimentel",
    "Lambayeque",
    "Ferreñafe",
  ],
  Cusco: [
    "Cusco",
    "San Jerónimo",
    "San Sebastián",
    "Santiago",
    "Wanchaq",
    "Urubamba",
    "Sicuani",
  ],
  Junín: [
    "Huancayo",
    "El Tambo",
    "Chilca",
    "Tarma",
    "Jauja",
    "La Merced",
    "Satipo",
  ],
  Áncash: [
    "Chimbote",
    "Nuevo Chimbote",
    "Huaraz",
    "Independencia",
    "Casma",
    "Huarmey",
  ],
  Ica: ["Ica", "Chincha Alta", "Pisco", "Nazca", "Parcona", "Subtanjalla"],
  Cajamarca: ["Cajamarca", "Baños del Inca", "Jaén", "Chota", "Cutervo"],
  Puno: ["Puno", "Juliaca", "Ilave", "Azángaro", "Ayaviri"],
  Tacna: [
    "Tacna",
    "Alto de la Alianza",
    "Ciudad Nueva",
    "Coronel Gregorio Albarracín",
    "Pocollay",
  ],
  Loreto: ["Iquitos", "Belén", "Punchana", "San Juan Bautista", "Yurimaguas"],
  "San Martín": ["Tarapoto", "Morales", "La Banda de Shilcayo", "Moyobamba", "Rioja"],
  Ucayali: ["Callería (Pucallpa)", "Manantay", "Yarinacocha", "Aguaytía"],
  Huánuco: ["Huánuco", "Amarilis", "Pillco Marca", "Tingo María"],
  Ayacucho: ["Ayacucho", "Carmen Alto", "Jesús Nazareno", "San Juan Bautista", "Huanta"],
  Apurímac: ["Abancay", "Andahuaylas", "Talavera"],
  Amazonas: ["Chachapoyas", "Bagua", "Bagua Grande"],
  Huancavelica: ["Huancavelica", "Ascensión", "Lircay", "Pampas"],
  "Madre de Dios": ["Tambopata (Puerto Maldonado)", "Las Piedras", "Inambari"],
  Moquegua: ["Moquegua", "Ilo", "Samegua"],
  Pasco: ["Chaupimarca (Cerro de Pasco)", "Yanacancha", "Oxapampa"],
  Tumbes: ["Tumbes", "Zarumilla", "Zorritos", "Aguas Verdes"],
};

const VALOR_OTRO_DISTRITO = "__OTRO__";

/* ==========================================================================
   3. ESTADO DE LA APLICACIÓN Y REFERENCIAS AL DOM
   ========================================================================== */
/**
 * Valida que una URL de imagen use únicamente rutas relativas locales o HTTPS.
 */
function esUrlImagenSegura(url) {
  if (typeof url !== "string") return false;
  const limpia = url.trim();
  return (
    limpia.startsWith("./") ||
    limpia.startsWith("/") ||
    limpia.startsWith("https://")
  );
}

/**
 * Carga el catálogo base definido en app.js (sanitizado).
 */
function cargarCatalogoInicial() {
  return CATALOGO_PRODUCTOS.filter(
    (prod) =>
      prod &&
      typeof prod.id === "string" &&
      typeof prod.nombre === "string" &&
      Number.isFinite(Number(prod.precio)) &&
      Number(prod.precio) > 0
  ).map((prod) => ({
    ...prod,
    precio: Number(prod.precio),
    imagen: esUrlImagenSegura(prod.imagen) ? prod.imagen : "",
    galeria: Array.isArray(prod.galeria)
      ? prod.galeria.filter((src) => esUrlImagenSegura(src))
      : undefined,
    activo: prod.activo !== false,
  }));
}

const catalogoInicial = cargarCatalogoInicial();

const estado = {
  catalogo: catalogoInicial,
  categoriaActiva: "Todos",
  terminoBusqueda: "",
  carrito: [], // carrito inicia vacío para que el usuario agregue productos
  modalProductoId: null,
  modalCantidadElegida: 1,
  toastTimer: null,
};

const dom = {
  // Encabezado y barra móvil
  headerCartCount: document.getElementById("header-cart-count"),
  mobileStickyBar: document.getElementById("mobile-sticky-bar"),
  stickyBarCount: document.getElementById("sticky-bar-count"),
  stickyBarPrice: document.getElementById("sticky-bar-price"),
  scrollOrderTriggers: document.querySelectorAll("[data-scroll-order]"),
  heroQuickDetailBtn: document.getElementById("hero-quick-detail-btn"),

  // Catálogo
  categoryTabs: document.getElementById("category-tabs"),
  catalogSearch: document.getElementById("catalog-search"),
  catalogResultsCount: document.getElementById("catalog-results-count"),
  catalogGrid: document.getElementById("catalog-grid"),
  catalogEmpty: document.getElementById("catalog-empty"),
  resetCatalogBtn: document.getElementById("reset-catalog-btn"),

  // Panel de pedido / carrito
  orderSection: document.getElementById("pedido"),
  cartItemsLabel: document.getElementById("cart-items-label"),
  clearCartBtn: document.getElementById("clear-cart-btn"),
  cartItemsList: document.getElementById("cart-items-list"),
  cartEmptyState: document.getElementById("cart-empty-state"),
  summarySubtotal: document.getElementById("summary-subtotal"),
  summaryDiscountRow: document.getElementById("summary-discount-row"),
  summaryDiscount: document.getElementById("summary-discount"),
  summaryTotal: document.getElementById("summary-total"),

  // Formulario contraentrega
  form: document.getElementById("cod-order-form"),
  inputName: document.getElementById("customer-name"),
  inputWhatsapp: document.getElementById("customer-whatsapp"),
  selectDepartment: document.getElementById("shipping-department"),
  selectDistrict: document.getElementById("shipping-district"),
  customDistrictWrapper: document.getElementById("custom-district-wrapper"),
  inputCustomDistrict: document.getElementById("custom-district"),
  coverageNote: document.getElementById("coverage-note"),
  inputAddress: document.getElementById("shipping-address"),
  inputReference: document.getElementById("shipping-reference"),
  submitBtn: document.getElementById("submit-order-btn"),

  // Errores del formulario
  errorName: document.getElementById("error-customer-name"),
  errorWhatsapp: document.getElementById("error-customer-whatsapp"),
  errorDepartment: document.getElementById("error-shipping-department"),
  errorDistrict: document.getElementById("error-shipping-district"),
  errorCustomDistrict: document.getElementById("error-custom-district"),
  errorAddress: document.getElementById("error-shipping-address"),
  formSubmitError: document.getElementById("form-submit-error"),

  // Confirmación de pedido
  confirmationCard: document.getElementById("order-confirmation"),
  confirmOrderId: document.getElementById("confirm-order-id"),
  confirmCustomerName: document.getElementById("confirm-customer-name"),
  confirmWhatsapp: document.getElementById("confirm-whatsapp"),
  confirmItemsSummary: document.getElementById("confirm-items-summary"),
  confirmAddress: document.getElementById("confirm-address"),
  confirmModality: document.getElementById("confirm-modality"),
  confirmTotal: document.getElementById("confirm-total"),
  demoWebhookNote: document.getElementById("demo-webhook-note"),
  newOrderBtn: document.getElementById("new-order-btn"),
  backToCatalogBtn: document.getElementById("back-to-catalog-btn"),

  // Modal de detalle de producto
  modal: document.getElementById("product-modal"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalStage: document.getElementById("modal-stage"),
  modalMainImage: document.getElementById("modal-main-image"),
  modalFallbackTitle: document.getElementById("modal-fallback-title"),
  modalThumbs: document.getElementById("modal-thumbs"),
  modalMeta: document.getElementById("modal-meta"),
  modalTitle: document.getElementById("modal-product-title"),
  modalDesc: document.getElementById("modal-product-desc"),
  modalBenefits: document.getElementById("modal-benefits-list"),
  modalPackOptions: document.getElementById("modal-pack-options"),
  modalOrderNowBtn: document.getElementById("modal-order-now-btn"),
  modalAddContinueBtn: document.getElementById("modal-add-continue-btn"),

  // Aviso flotante de confirmación rápida
  toast: document.getElementById("cart-toast"),
  toastText: document.getElementById("cart-toast-text"),
};

/* ==========================================================================
   4. FUNCIONES AUXILIARES DE CÁLCULO, FORMATO Y VALIDACIÓN
   ========================================================================== */

/**
 * Formatea montos numéricos a Soles peruanos (ej. 159 -> "S/ 159.00").
 */
function formatearSoles(monto) {
  return `S/ ${Number(monto).toFixed(2)}`;
}

/**
 * Devuelve solo los productos activos (visibles para los clientes en la tienda).
 */
function obtenerProductosVisibles() {
  return estado.catalogo.filter((prod) => prod.activo !== false);
}

/**
 * Busca un producto del catálogo actual por su identificador único.
 */
function obtenerProductoPorId(productId) {
  return estado.catalogo.find((prod) => prod.id === productId) || null;
}

/**
 * Calcula el precio con descuento por paquete según la cantidad elegida
 * (1 ud = 0%, 2 uds = 10%, 3 o más uds = 18%).
 */
function calcularLineaProducto(producto, cantidad) {
  const nivel = cantidad >= 3 ? 3 : cantidad === 2 ? 2 : 1;
  const regla = REGLAS_PAQUETE[nivel];
  const subtotalBase = Number((producto.precio * cantidad).toFixed(2));
  const descuento = Number(((subtotalBase * regla.descuentoPct) / 100).toFixed(2));
  const totalLinea = Number((subtotalBase - descuento).toFixed(2));
  const precioUnitarioEfectivo = Number((totalLinea / cantidad).toFixed(2));

  return {
    producto,
    cantidad,
    nivelPaquete: nivel,
    etiquetaPaquete: regla.etiqueta,
    descuentoPct: regla.descuentoPct,
    subtotalBase,
    descuento,
    totalLinea,
    precioUnitarioEfectivo,
  };
}

/**
 * Calcula los totales globales del carrito contraentrega.
 */
function calcularTotalesCarrito() {
  const lineas = estado.carrito
    .map((item) => {
      const producto = obtenerProductoPorId(item.productId);
      return producto ? calcularLineaProducto(producto, item.cantidad) : null;
    })
    .filter(Boolean);

  const totalUnidades = lineas.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotal = Number(
    lineas.reduce((acc, item) => acc + item.subtotalBase, 0).toFixed(2)
  );
  const descuento = Number(
    lineas.reduce((acc, item) => acc + item.descuento, 0).toFixed(2)
  );
  const totalFinal = Number(
    lineas.reduce((acc, item) => acc + item.totalLinea, 0).toFixed(2)
  );

  return { lineas, totalUnidades, subtotal, descuento, totalFinal };
}

/**
 * Genera un código único legible para identificar cada pedido registrado.
 */
function generarCodigoPedido() {
  const anio = new Date().getFullYear();
  const aleatorio = Math.floor(1000 + Math.random() * 9000);
  return `PED-${anio}-${aleatorio}`;
}

/**
 * Valida estrictamente que el teléfono contenga exactamente 9 dígitos numéricos.
 */
function esTelefonoValido9Digitos(valor) {
  const soloDigitos = String(valor || "").replace(/\D/g, "");
  return /^\d{9}$/.test(soloDigitos);
}

/**
 * Lee los parámetros UTM de la URL para trazabilidad de campañas publicitarias.
 */
function obtenerParametrosUTM() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
  };
}

/**
 * Protege una imagen para mostrar su respaldo CSS en caso de error de carga.
 */
function vincularRespaldoImagen(imgEl) {
  if (!imgEl) return;
  imgEl.addEventListener("error", () => {
    const figura = imgEl.closest("figure");
    if (figura) figura.classList.add("has-image-error");
  });
}

/**
 * Muestra un aviso breve y no intrusivo al agregar productos al pedido.
 */
function mostrarToast(mensaje) {
  if (!dom.toast || !dom.toastText) return;
  dom.toastText.textContent = mensaje;
  dom.toast.classList.remove("is-hidden");

  if (estado.toastTimer) clearTimeout(estado.toastTimer);
  estado.toastTimer = setTimeout(() => {
    dom.toast?.classList.add("is-hidden");
  }, 3200);
}

/* ==========================================================================
   5. RENDERIZADO DEL CATÁLOGO, FILTROS POR CATEGORÍA Y BUSCADOR
   ========================================================================== */

/**
 * Construye dinámicamente las pestañas de categorías a partir de CATALOGO_PRODUCTOS.
 */
function renderizarPestanasCategorias() {
  if (!dom.categoryTabs) return;

  const visibles = obtenerProductosVisibles();
  const categoriasUnicas = [
    "Todos",
    ...Array.from(new Set(visibles.map((prod) => prod.categoria))),
  ];

  // Si la categoría seleccionada ya no existe, volver a "Todos"
  if (!categoriasUnicas.includes(estado.categoriaActiva)) {
    estado.categoriaActiva = "Todos";
  }

  dom.categoryTabs.innerHTML = "";

  categoriasUnicas.forEach((categoria) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = `category-tab${estado.categoriaActiva === categoria ? " is-active" : ""}`;
    btn.setAttribute("aria-selected", String(estado.categoriaActiva === categoria));
    btn.textContent = categoria;

    btn.addEventListener("click", () => {
      estado.categoriaActiva = categoria;
      renderizarPestanasCategorias();
      renderizarGrillaCatalogo();
    });

    dom.categoryTabs.appendChild(btn);
  });
}

/**
 * Filtra y renderiza las tarjetas de producto visibles dentro de #catalog-grid.
 */
function renderizarGrillaCatalogo() {
  if (!dom.catalogGrid) return;

  const consulta = estado.terminoBusqueda.trim().toLowerCase();
  const filtrados = obtenerProductosVisibles().filter((prod) => {
    const coincideCategoria =
      estado.categoriaActiva === "Todos" || prod.categoria === estado.categoriaActiva;
    const coincideTexto =
      !consulta ||
      prod.nombre.toLowerCase().includes(consulta) ||
      prod.categoria.toLowerCase().includes(consulta) ||
      prod.resumen.toLowerCase().includes(consulta);
    return coincideCategoria && coincideTexto;
  });

  if (dom.catalogResultsCount) {
    const textoTotal =
      filtrados.length === 1
        ? "Mostrando 1 producto"
        : `Mostrando ${filtrados.length} productos`;
    dom.catalogResultsCount.textContent = textoTotal;
  }

  dom.catalogGrid.innerHTML = "";

  if (filtrados.length === 0) {
    dom.catalogEmpty?.classList.remove("is-hidden");
    return;
  }

  dom.catalogEmpty?.classList.add("is-hidden");

  filtrados.forEach((producto) => {
    const enCarrito = estado.carrito.find((item) => item.productId === producto.id);
    const ahorro = Math.max(0, Math.round(producto.precioAnterior - producto.precio));

    const card = document.createElement("article");
    card.className = "product-card";

    // Fotografía 4:3 del producto (abre modal al hacer clic)
    const figure = document.createElement("figure");
    figure.className = "product-media";
    figure.addEventListener("click", () => abrirModalProducto(producto.id));

    const img = document.createElement("img");
    img.src = producto.imagen;
    img.alt = producto.nombre;
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    vincularRespaldoImagen(img);

    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.setAttribute("aria-hidden", "true");
    const fallbackTitle = document.createElement("span");
    fallbackTitle.className = "fallback-title";
    fallbackTitle.textContent = producto.nombre;
    const fallbackCaption = document.createElement("span");
    fallbackCaption.className = "fallback-caption";
    fallbackCaption.textContent = producto.categoria;
    fallback.appendChild(fallbackTitle);
    fallback.appendChild(fallbackCaption);

    figure.appendChild(img);
    figure.appendChild(fallback);

    // Cuerpo de la tarjeta con orden de campos estrictamente uniforme
    const body = document.createElement("div");
    body.className = "product-body";

    const meta = document.createElement("p");
    meta.className = "product-meta";
    meta.textContent = `${producto.categoria} · ★ ${producto.calificacion} (${producto.resenas})`;

    const title = document.createElement("h3");
    title.className = "product-title";
    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "product-title-btn";
    titleBtn.textContent = producto.nombre;
    titleBtn.addEventListener("click", () => abrirModalProducto(producto.id));
    title.appendChild(titleBtn);

    const summary = document.createElement("p");
    summary.className = "product-summary";
    summary.textContent = producto.resumen;

    const priceRow = document.createElement("div");
    priceRow.className = "product-price-row";
    const priceSpan = document.createElement("span");
    priceSpan.className = "product-price tabular-nums";
    priceSpan.textContent = formatearSoles(producto.precio);
    priceRow.appendChild(priceSpan);
    if (producto.precioAnterior > producto.precio) {
      const compareSpan = document.createElement("span");
      compareSpan.className = "product-compare tabular-nums";
      compareSpan.textContent = formatearSoles(producto.precioAnterior);
      priceRow.appendChild(compareSpan);
    }
    if (ahorro > 0) {
      const saveSpan = document.createElement("span");
      saveSpan.className = "product-save";
      saveSpan.textContent = `Ahorras S/ ${ahorro}`;
      priceRow.appendChild(saveSpan);
    }

    // Acciones claras: Ver detalle + Agregar al pedido
    const actions = document.createElement("div");
    actions.className = "product-card-actions";

    const btnDetail = document.createElement("button");
    btnDetail.type = "button";
    btnDetail.className = "btn btn-secondary btn-sm";
    btnDetail.textContent = "Ver detalle";
    btnDetail.addEventListener("click", () => abrirModalProducto(producto.id));

    const btnAdd = document.createElement("button");
    btnAdd.type = "button";
    btnAdd.className = "btn btn-primary btn-sm";
    btnAdd.textContent = enCarrito ? `En pedido (${enCarrito.cantidad})` : "Agregar";
    btnAdd.addEventListener("click", () => {
      agregarProductoAlCarrito(producto.id, 1);
      mostrarToast(`Agregado: ${producto.nombre}`);
    });

    actions.appendChild(btnDetail);
    actions.appendChild(btnAdd);

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(summary);
    body.appendChild(priceRow);
    body.appendChild(actions);

    // Si el producto ya está en el pedido, mostrar botón directo para eliminarlo
    if (enCarrito) {
      const btnRemoveCard = document.createElement("button");
      btnRemoveCard.type = "button";
      btnRemoveCard.className = "product-remove-inline";
      btnRemoveCard.textContent = "Eliminar del carrito";
      btnRemoveCard.addEventListener("click", () => {
        actualizarCantidadCarrito(producto.id, 0);
        mostrarToast(`Eliminado: ${producto.nombre}`);
      });
      body.appendChild(btnRemoveCard);
    }

    card.appendChild(figure);
    card.appendChild(body);
    dom.catalogGrid.appendChild(card);
  });
}

/* ==========================================================================
   6. MODAL DE DETALLE DE PRODUCTO Y SELECTOR DE PAQUETE (1x / 2x / 3x)
   ========================================================================== */

/**
 * Abre el modal con detalles, galería y paquetes del producto seleccionado.
 */
function abrirModalProducto(productId) {
  const producto = obtenerProductoPorId(productId);
  if (!producto || !dom.modal) return;

  estado.modalProductoId = productId;
  const existente = estado.carrito.find((item) => item.productId === productId);
  estado.modalCantidadElegida = existente ? Math.min(3, Math.max(1, existente.cantidad)) : 1;

  // Imagen principal y miniaturas opcionales
  dom.modalStage?.classList.remove("has-image-error");
  if (dom.modalMainImage) {
    dom.modalMainImage.src = producto.imagen;
    dom.modalMainImage.alt = producto.nombre;
  }
  if (dom.modalFallbackTitle) {
    dom.modalFallbackTitle.textContent = producto.nombre;
  }

  // Galería de miniaturas si el producto tiene más de 1 imagen
  if (dom.modalThumbs) {
    dom.modalThumbs.innerHTML = "";
    const fotos = producto.galeria && producto.galeria.length > 1 ? producto.galeria : [];
    dom.modalThumbs.classList.toggle("is-hidden", fotos.length === 0);

    fotos.forEach((src, index) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = `modal-thumb-btn${index === 0 ? " is-active" : ""}`;
      thumbBtn.setAttribute("aria-label", `Ver imagen ${index + 1} de ${producto.nombre}`);
      const thumbImg = document.createElement("img");
      thumbImg.src = src;
      thumbImg.alt = "";
      thumbImg.referrerPolicy = "no-referrer";
      thumbBtn.appendChild(thumbImg);

      thumbBtn.addEventListener("click", () => {
        dom.modalStage?.classList.remove("has-image-error");
        if (dom.modalMainImage) dom.modalMainImage.src = src;
        dom.modalThumbs
          ?.querySelectorAll(".modal-thumb-btn")
          .forEach((b) => b.classList.toggle("is-active", b === thumbBtn));
      });
      dom.modalThumbs.appendChild(thumbBtn);
    });
  }

  // Metadatos, título, descripción y beneficios
  if (dom.modalMeta) {
    dom.modalMeta.textContent = `${producto.categoria} · SKU ${producto.sku} · ★ ${producto.calificacion} (${producto.resenas} reseñas)`;
  }
  if (dom.modalTitle) dom.modalTitle.textContent = producto.nombre;
  if (dom.modalDesc) dom.modalDesc.textContent = producto.descripcion;

  if (dom.modalBenefits) {
    dom.modalBenefits.innerHTML = "";
    producto.beneficios.forEach((beneficio) => {
      const li = document.createElement("li");
      li.textContent = beneficio;
      dom.modalBenefits.appendChild(li);
    });
  }

  renderizarPaquetesEnModal(producto);

  dom.modal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
  dom.modalCloseBtn?.focus();
}

/**
 * Renderiza las opciones de paquete (1x / 2x / 3x) dentro del modal de producto.
 */
function renderizarPaquetesEnModal(producto) {
  if (!dom.modalPackOptions) return;

  dom.modalPackOptions.innerHTML = "";
  [1, 2, 3].forEach((cantidad) => {
    const calculo = calcularLineaProducto(producto, cantidad);
    const seleccionado = estado.modalCantidadElegida === cantidad;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "radio";
    btn.className = `modal-pack-card${seleccionado ? " is-selected" : ""}`;
    btn.setAttribute("aria-checked", String(seleccionado));

    const subtexto =
      calculo.descuento > 0
        ? `${formatearSoles(calculo.precioUnitarioEfectivo)} c/u · Ahorras ${formatearSoles(calculo.descuento)}`
        : "Precio individual · Envío gratis Lima y Callao";

    const packTextWrap = document.createElement("span");
    const packTitle = document.createElement("span");
    packTitle.className = "modal-pack-title";
    packTitle.textContent = calculo.etiquetaPaquete;
    const packSub = document.createElement("span");
    packSub.className = "modal-pack-sub";
    packSub.textContent = subtexto;
    packTextWrap.appendChild(packTitle);
    packTextWrap.appendChild(packSub);

    const packPrice = document.createElement("span");
    packPrice.className = "modal-pack-price tabular-nums";
    packPrice.textContent = formatearSoles(calculo.totalLinea);

    btn.appendChild(packTextWrap);
    btn.appendChild(packPrice);

    btn.addEventListener("click", () => {
      estado.modalCantidadElegida = cantidad;
      renderizarPaquetesEnModal(producto);
    });

    dom.modalPackOptions.appendChild(btn);
  });
}

function cerrarModalProducto() {
  dom.modal?.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
  estado.modalProductoId = null;
}

/* ==========================================================================
   7. GESTIÓN DEL CARRITO MULTI-PRODUCTO Y RESUMEN EN VIVO
   ========================================================================== */

/**
 * Agrega un producto al pedido (o incrementa su cantidad si ya estaba agregado).
 */
function agregarProductoAlCarrito(productId, cantidadSumar = 1, reemplazarCantidad = false) {
  const existente = estado.carrito.find((item) => item.productId === productId);
  if (existente) {
    existente.cantidad = reemplazarCantidad
      ? cantidadSumar
      : Math.min(20, existente.cantidad + cantidadSumar);
  } else {
    estado.carrito.push({ productId, cantidad: cantidadSumar });
  }

  // Si estaba visible la confirmación anterior, volver a mostrar el formulario activo
  if (dom.confirmationCard && !dom.confirmationCard.classList.contains("is-hidden")) {
    dom.confirmationCard.classList.add("is-hidden");
    dom.form?.classList.remove("is-hidden");
  }

  dom.formSubmitError?.classList.add("is-hidden");
  renderizarCarrito();
  renderizarGrillaCatalogo();
}

/**
 * Actualiza la cantidad exacta de un producto en el pedido o lo elimina si llega a 0.
 */
function actualizarCantidadCarrito(productId, nuevaCantidad) {
  if (nuevaCantidad <= 0) {
    estado.carrito = estado.carrito.filter((item) => item.productId !== productId);
  } else {
    const item = estado.carrito.find((entry) => entry.productId === productId);
    if (item) item.cantidad = Math.min(20, nuevaCantidad);
  }

  renderizarCarrito();
  renderizarGrillaCatalogo();
}

/**
 * Dibuja los productos dentro del panel "1. Tu pedido" y sincroniza todos los totales.
 */
function renderizarCarrito() {
  const { lineas, totalUnidades, subtotal, descuento, totalFinal } =
    calcularTotalesCarrito();

  // Sincronizar contadores en Header y barra móvil fija
  if (dom.headerCartCount) {
    dom.headerCartCount.textContent = String(totalUnidades);
  }
  if (dom.cartItemsLabel) {
    dom.cartItemsLabel.textContent =
      totalUnidades === 1 ? "1 unidad" : `${totalUnidades} unidades`;
  }
  if (dom.stickyBarCount) {
    const etiqueta =
      totalUnidades === 1 ? "1 unidad" : `${totalUnidades} unidades`;
    dom.stickyBarCount.textContent = `${etiqueta} · Pagas al recibir`;
  }
  if (dom.stickyBarPrice) {
    dom.stickyBarPrice.textContent = formatearSoles(totalFinal);
  }

  // Desglose de totales
  if (dom.summarySubtotal) dom.summarySubtotal.textContent = formatearSoles(subtotal);
  if (dom.summaryDiscountRow && dom.summaryDiscount) {
    dom.summaryDiscountRow.classList.toggle("is-hidden", descuento <= 0);
    dom.summaryDiscount.textContent = `- ${formatearSoles(descuento)}`;
  }
  if (dom.summaryTotal) dom.summaryTotal.textContent = formatearSoles(totalFinal);

  if (dom.submitBtn && !dom.submitBtn.disabled) {
    dom.submitBtn.textContent =
      totalUnidades > 0
        ? `Confirmar pedido contraentrega — ${formatearSoles(totalFinal)}`
        : "Agrega un producto para confirmar";
  }

  // Mostrar u ocultar el botón "Vaciar carrito" según si hay productos
  dom.clearCartBtn?.classList.toggle("is-hidden", lineas.length === 0);

  // Renderizado de las filas del pedido
  if (!dom.cartItemsList) return;
  dom.cartItemsList.innerHTML = "";

  if (lineas.length === 0) {
    dom.cartEmptyState?.classList.remove("is-hidden");
    return;
  }

  dom.cartEmptyState?.classList.add("is-hidden");

  lineas.forEach((linea) => {
    const { producto, cantidad, totalLinea, descuentoPct } = linea;
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";

    // Fila superior: miniatura, título, precio de línea y botón visible Eliminar
    const top = document.createElement("div");
    top.className = "cart-item-top";

    const thumb = document.createElement("img");
    thumb.src = producto.imagen;
    thumb.alt = producto.nombre;
    thumb.className = "cart-item-thumb";
    thumb.referrerPolicy = "no-referrer";

    const info = document.createElement("div");
    info.className = "cart-item-info";
    const infoName = document.createElement("p");
    infoName.className = "cart-item-name";
    infoName.textContent = producto.nombre;
    const infoMeta = document.createElement("p");
    infoMeta.className = "cart-item-meta";
    infoMeta.textContent = `${formatearSoles(producto.precio)} c/u${descuentoPct > 0 ? ` · -${descuentoPct}% aplicado` : ""}`;
    info.appendChild(infoName);
    info.appendChild(infoMeta);

    const priceCol = document.createElement("div");
    priceCol.className = "cart-item-price-col";

    const subtotalSpan = document.createElement("span");
    subtotalSpan.className = "cart-item-subtotal tabular-nums";
    subtotalSpan.textContent = formatearSoles(totalLinea);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "cart-remove-btn";
    removeBtn.setAttribute("aria-label", `Eliminar ${producto.nombre} del carrito`);
    removeBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
      </svg>
      <span>Eliminar</span>
    `;
    removeBtn.addEventListener("click", () => {
      actualizarCantidadCarrito(producto.id, 0);
      mostrarToast(`Eliminado: ${producto.nombre}`);
    });

    priceCol.appendChild(subtotalSpan);
    priceCol.appendChild(removeBtn);

    top.appendChild(thumb);
    top.appendChild(info);
    top.appendChild(priceCol);

    // Fila inferior: botones rápidos de paquete (1x / 2x / 3x) y controles +/-
    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const packGroup = document.createElement("div");
    packGroup.className = "pack-pills-group";
    packGroup.setAttribute("role", "group");
    packGroup.setAttribute("aria-label", `Paquete para ${producto.nombre}`);

    [
      { qty: 1, label: "1 ud" },
      { qty: 2, label: "2 uds (-10%)" },
      { qty: 3, label: "3 uds (-18%)" },
    ].forEach((tier) => {
      const tierBtn = document.createElement("button");
      tierBtn.type = "button";
      const activo =
        tier.qty === 3 ? cantidad >= 3 : cantidad === tier.qty;
      tierBtn.className = `pack-tier-btn${activo ? " is-active" : ""}`;
      tierBtn.textContent = tier.label;
      tierBtn.addEventListener("click", () =>
        actualizarCantidadCarrito(producto.id, tier.qty)
      );
      packGroup.appendChild(tierBtn);
    });

    const stepper = document.createElement("div");
    stepper.className = "qty-stepper";

    const btnMinus = document.createElement("button");
    btnMinus.type = "button";
    btnMinus.className = "qty-btn";
    btnMinus.setAttribute("aria-label", `Disminuir cantidad de ${producto.nombre}`);
    btnMinus.textContent = "−";
    btnMinus.addEventListener("click", () =>
      actualizarCantidadCarrito(producto.id, cantidad - 1)
    );

    const qtyText = document.createElement("span");
    qtyText.className = "qty-value tabular-nums";
    qtyText.textContent = String(cantidad);

    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.className = "qty-btn";
    btnPlus.setAttribute("aria-label", `Aumentar cantidad de ${producto.nombre}`);
    btnPlus.textContent = "+";
    btnPlus.addEventListener("click", () =>
      actualizarCantidadCarrito(producto.id, cantidad + 1)
    );

    stepper.appendChild(btnMinus);
    stepper.appendChild(qtyText);
    stepper.appendChild(btnPlus);

    controls.appendChild(packGroup);
    controls.appendChild(stepper);

    itemEl.appendChild(top);
    itemEl.appendChild(controls);
    dom.cartItemsList.appendChild(itemEl);
  });
}

/* ==========================================================================
   8. SELECTOR EN CASCADA DE DEPARTAMENTOS Y DISTRITOS DEL PERÚ
   ========================================================================== */

function establecerErrorCampo(inputEl, errorEl, mensaje) {
  if (!inputEl || !errorEl) return;
  if (mensaje) {
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = mensaje;
  } else {
    inputEl.classList.remove("is-invalid");
    inputEl.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }
}

function inicializarSelectorUbigeo() {
  if (!dom.selectDepartment || !dom.selectDistrict) return;

  Object.keys(UBIGEO_PERU).forEach((depto) => {
    const option = document.createElement("option");
    option.value = depto;
    option.textContent = depto;
    dom.selectDepartment.appendChild(option);
  });

  dom.selectDepartment.addEventListener("change", () => {
    const departamento = dom.selectDepartment.value;
    establecerErrorCampo(dom.selectDepartment, dom.errorDepartment, "");
    establecerErrorCampo(dom.selectDistrict, dom.errorDistrict, "");
    ocultarDistritoPersonalizado();

    dom.selectDistrict.innerHTML = "";

    if (!departamento) {
      dom.selectDistrict.disabled = true;
      dom.selectDistrict.innerHTML = '<option value="">Primero elige departamento</option>';
      dom.coverageNote?.classList.add("is-hidden");
      return;
    }

    dom.selectDistrict.disabled = false;
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Selecciona tu distrito";
    dom.selectDistrict.appendChild(placeholder);

    (UBIGEO_PERU[departamento] || []).forEach((distrito) => {
      const opt = document.createElement("option");
      opt.value = distrito;
      opt.textContent = distrito;
      dom.selectDistrict.appendChild(opt);
    });

    const otroOpt = document.createElement("option");
    otroOpt.value = VALOR_OTRO_DISTRITO;
    otroOpt.textContent = "Otro distrito (escribir manualmente)";
    dom.selectDistrict.appendChild(otroOpt);

    actualizarNotaCobertura(departamento);
  });

  dom.selectDistrict.addEventListener("change", () => {
    establecerErrorCampo(dom.selectDistrict, dom.errorDistrict, "");
    if (dom.selectDistrict.value === VALOR_OTRO_DISTRITO) {
      dom.customDistrictWrapper?.classList.remove("is-hidden");
      dom.inputCustomDistrict?.setAttribute("required", "true");
      dom.inputCustomDistrict?.focus();
    } else {
      ocultarDistritoPersonalizado();
    }
  });
}

function ocultarDistritoPersonalizado() {
  dom.customDistrictWrapper?.classList.add("is-hidden");
  if (dom.inputCustomDistrict) {
    dom.inputCustomDistrict.removeAttribute("required");
    dom.inputCustomDistrict.value = "";
  }
  establecerErrorCampo(dom.inputCustomDistrict, dom.errorCustomDistrict, "");
}

function actualizarNotaCobertura(departamento) {
  if (!dom.coverageNote) return;
  const esLimaOCallao = departamento === "Lima" || departamento === "Callao";
  dom.coverageNote.textContent = esLimaOCallao
    ? "Cobertura Lima y Callao: pago al recibir en efectivo, Yape o Plin. Confirmamos tu fecha estimada de entrega por WhatsApp tras registrar el pedido."
    : `Envío a ${departamento}: despacho por courier aliado o agencia (Shalom / Olva). Confirmamos la fecha estimada de llegada por WhatsApp antes de despachar.`;
  dom.coverageNote.classList.remove("is-hidden");
}

/* ==========================================================================
   9. VALIDACIÓN EN TIEMPO REAL Y VALIDACIÓN COMPLETA DEL PEDIDO
   ========================================================================== */

function inicializarValidacionEnVivo() {
  // Permite únicamente dígitos y un máximo de 9 cifras en WhatsApp
  dom.inputWhatsapp?.addEventListener("input", () => {
    const limpio = dom.inputWhatsapp.value.replace(/\D/g, "").slice(0, 9);
    dom.inputWhatsapp.value = limpio;
    if (esTelefonoValido9Digitos(limpio)) {
      establecerErrorCampo(dom.inputWhatsapp, dom.errorWhatsapp, "");
    }
  });

  dom.inputWhatsapp?.addEventListener("blur", () => {
    const valor = dom.inputWhatsapp.value.trim();
    if (valor && !esTelefonoValido9Digitos(valor)) {
      establecerErrorCampo(
        dom.inputWhatsapp,
        dom.errorWhatsapp,
        "El número de WhatsApp debe tener exactamente 9 dígitos."
      );
    }
  });

  dom.inputName?.addEventListener("input", () => {
    if (dom.inputName.value.trim().length >= 3) {
      establecerErrorCampo(dom.inputName, dom.errorName, "");
    }
  });

  dom.inputCustomDistrict?.addEventListener("input", () => {
    if (dom.inputCustomDistrict.value.trim().length >= 2) {
      establecerErrorCampo(dom.inputCustomDistrict, dom.errorCustomDistrict, "");
    }
  });

  dom.inputAddress?.addEventListener("input", () => {
    if (dom.inputAddress.value.trim().length >= 6) {
      establecerErrorCampo(dom.inputAddress, dom.errorAddress, "");
    }
  });
}

function validarFormularioCompleto() {
  // 0. Verificar que haya al menos un producto en el pedido
  if (estado.carrito.length === 0) {
    if (dom.formSubmitError) {
      dom.formSubmitError.textContent =
        "Agrega al menos un producto del catálogo antes de confirmar tu pedido.";
      dom.formSubmitError.classList.remove("is-hidden");
    }
    return false;
  }

  let primerCampoInvalido = null;

  const nombre = dom.inputName?.value.trim() || "";
  const whatsapp = dom.inputWhatsapp?.value.replace(/\D/g, "") || "";
  const departamento = dom.selectDepartment?.value || "";
  const distritoSelect = dom.selectDistrict?.value || "";
  const distritoPersonalizado = dom.inputCustomDistrict?.value.trim() || "";
  const direccion = dom.inputAddress?.value.trim() || "";

  if (nombre.length < 3) {
    establecerErrorCampo(dom.inputName, dom.errorName, "Ingresa tu nombre y apellido completo.");
    primerCampoInvalido ||= dom.inputName;
  } else {
    establecerErrorCampo(dom.inputName, dom.errorName, "");
  }

  // Validación estricta de WhatsApp de 9 dígitos
  if (!esTelefonoValido9Digitos(whatsapp)) {
    establecerErrorCampo(
      dom.inputWhatsapp,
      dom.errorWhatsapp,
      "Ingresa un número de WhatsApp válido de exactamente 9 dígitos."
    );
    primerCampoInvalido ||= dom.inputWhatsapp;
  } else {
    establecerErrorCampo(dom.inputWhatsapp, dom.errorWhatsapp, "");
  }

  if (!departamento) {
    establecerErrorCampo(dom.selectDepartment, dom.errorDepartment, "Selecciona tu departamento.");
    primerCampoInvalido ||= dom.selectDepartment;
  } else {
    establecerErrorCampo(dom.selectDepartment, dom.errorDepartment, "");
  }

  if (!distritoSelect) {
    establecerErrorCampo(dom.selectDistrict, dom.errorDistrict, "Selecciona tu distrito.");
    primerCampoInvalido ||= dom.selectDistrict;
  } else {
    establecerErrorCampo(dom.selectDistrict, dom.errorDistrict, "");
  }

  if (distritoSelect === VALOR_OTRO_DISTRITO && distritoPersonalizado.length < 2) {
    establecerErrorCampo(
      dom.inputCustomDistrict,
      dom.errorCustomDistrict,
      "Escribe el nombre de tu distrito."
    );
    primerCampoInvalido ||= dom.inputCustomDistrict;
  } else {
    establecerErrorCampo(dom.inputCustomDistrict, dom.errorCustomDistrict, "");
  }

  if (direccion.length < 6) {
    establecerErrorCampo(
      dom.inputAddress,
      dom.errorAddress,
      "Ingresa tu dirección exacta (calle/avenida, número y urbanización)."
    );
    primerCampoInvalido ||= dom.inputAddress;
  } else {
    establecerErrorCampo(dom.inputAddress, dom.errorAddress, "");
  }

  if (primerCampoInvalido) {
    primerCampoInvalido.focus();
    return false;
  }

  return true;
}

/* ==========================================================================
   10. CONSTRUCCIÓN DEL PAYLOAD JSON MULTI-PRODUCTO Y ENVÍO VÍA FETCH() POST
   ========================================================================== */

/**
 * Construye el payload JSON completo con todos los ítems elegidos, precios y datos
 * del cliente, listo para automatizaciones con Aliclik, Make, n8n o Google Sheets.
 */
function construirPayloadPedido() {
  const { lineas, totalUnidades, subtotal, descuento, totalFinal } =
    calcularTotalesCarrito();
  const departamento = dom.selectDepartment.value;
  const distrito =
    dom.selectDistrict.value === VALOR_OTRO_DISTRITO
      ? dom.inputCustomDistrict.value.trim()
      : dom.selectDistrict.value;
  const whatsappLimpio = dom.inputWhatsapp.value.replace(/\D/g, "");
  const esLimaOCallao = departamento === "Lima" || departamento === "Callao";

  return {
    order_id: generarCodigoPedido(),
    created_at: new Date().toISOString(),
    payment_method: "contraentrega",
    currency: "PEN",
    customer: {
      full_name: dom.inputName.value.trim(),
      whatsapp: whatsappLimpio,
      whatsapp_e164: `+51${whatsappLimpio}`,
    },
    shipping: {
      country: "Perú",
      department: departamento,
      district: distrito,
      address: dom.inputAddress.value.trim(),
      reference: dom.inputReference?.value.trim() || "",
      delivery_modality: esLimaOCallao
        ? "Contraentrega a domicilio (Lima / Callao)"
        : "Envío a provincia (Courier / Agencia)",
    },
    items: lineas.map((linea) => ({
      product_id: linea.producto.id,
      sku: linea.producto.sku,
      name: linea.producto.nombre,
      category: linea.producto.categoria,
      quantity: linea.cantidad,
      package_label: linea.etiquetaPaquete,
      unit_price: linea.producto.precio,
      effective_unit_price: linea.precioUnitarioEfectivo,
      discount: linea.descuento,
      line_total: linea.totalLinea,
    })),
    totals: {
      total_units: totalUnidades,
      subtotal: subtotal,
      discount: descuento,
      shipping_cost: 0,
      total_price: totalFinal,
    },
    source: {
      url: window.location.href,
      ...obtenerParametrosUTM(),
    },
  };
}

/**
 * Envía el pedido en formato JSON mediante fetch() POST hacia WEBHOOK_URL.
 * Si WEBHOOK_URL aún conserva la URL de ejemplo, ejecuta un modo prueba seguro.
 */
async function enviarPedidoAlWebhook(payload) {
  const esUrlDeEjemplo = WEBHOOK_URL.includes("REEMPLAZA_CON_TU_WEBHOOK");

  if (esUrlDeEjemplo) {
    console.info("[Modo prueba Webhook] Payload JSON multi-producto listo:", payload);
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, demo: true };
  }

  if (!WEBHOOK_URL.startsWith("https://")) {
    throw new Error("WEBHOOK_URL debe usar HTTPS en producción.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const respuesta = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status} al enviar al webhook`);
    }

    return { ok: true, demo: false };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Renderiza la pantalla de confirmación limpia con el listado de productos pedidos.
 */
function mostrarConfirmacionPedido(payload, esModoDemo) {
  if (!dom.form || !dom.confirmationCard) return;

  dom.confirmOrderId.textContent = payload.order_id;
  dom.confirmCustomerName.textContent = payload.customer.full_name;
  dom.confirmWhatsapp.textContent = payload.customer.whatsapp_e164;

  // Listar cada producto confirmado
  if (dom.confirmItemsSummary) {
    dom.confirmItemsSummary.innerHTML = "";
    const ul = document.createElement("ul");
    ul.className = "confirm-items-ul";
    payload.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.quantity}x ${item.name} — ${formatearSoles(item.line_total)}`;
      ul.appendChild(li);
    });
    dom.confirmItemsSummary.appendChild(ul);
  }

  dom.confirmAddress.textContent = [
    payload.shipping.address,
    payload.shipping.district,
    payload.shipping.department,
  ].join(", ");
  dom.confirmModality.textContent = payload.shipping.delivery_modality;
  dom.confirmTotal.textContent = formatearSoles(payload.totals.total_price);

  dom.demoWebhookNote?.classList.toggle("is-hidden", !esModoDemo);

  dom.form.classList.add("is-hidden");
  dom.confirmationCard.classList.remove("is-hidden");
  dom.confirmationCard.focus();
  dom.orderSection?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function reiniciarFormulario() {
  if (!dom.form || !dom.confirmationCard) return;

  dom.form.reset();
  ocultarDistritoPersonalizado();
  dom.coverageNote?.classList.add("is-hidden");
  dom.formSubmitError?.classList.add("is-hidden");

  if (dom.selectDistrict) {
    dom.selectDistrict.disabled = true;
    dom.selectDistrict.innerHTML = '<option value="">Primero elige departamento</option>';
  }

  [
    [dom.inputName, dom.errorName],
    [dom.inputWhatsapp, dom.errorWhatsapp],
    [dom.selectDepartment, dom.errorDepartment],
    [dom.selectDistrict, dom.errorDistrict],
    [dom.inputCustomDistrict, dom.errorCustomDistrict],
    [dom.inputAddress, dom.errorAddress],
  ].forEach(([input, error]) => establecerErrorCampo(input, error, ""));

  dom.confirmationCard.classList.add("is-hidden");
  dom.form.classList.remove("is-hidden");
  dom.inputName?.focus();
}

function inicializarEnvioFormulario() {
  if (!dom.form) return;

  dom.form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    dom.formSubmitError?.classList.add("is-hidden");

    if (!validarFormularioCompleto()) return;

    const payload = construirPayloadPedido();

    if (dom.submitBtn) {
      dom.submitBtn.disabled = true;
      dom.submitBtn.textContent = "Procesando tu pedido...";
    }

    try {
      const resultado = await enviarPedidoAlWebhook(payload);
      mostrarConfirmacionPedido(payload, resultado.demo);
    } catch (error) {
      console.error("Error al enviar pedido al webhook:", error);
      if (dom.formSubmitError) {
        dom.formSubmitError.textContent =
          "No pudimos registrar tu pedido por un problema de conexión. Por favor, inténtalo nuevamente.";
        dom.formSubmitError.classList.remove("is-hidden");
      }
    } finally {
      if (dom.submitBtn) {
        dom.submitBtn.disabled = false;
        renderizarCarrito();
      }
    }
  });

  dom.newOrderBtn?.addEventListener("click", reiniciarFormulario);
}

/* ==========================================================================
   11. EVENTOS DE INTERACCIÓN (BUSCADOR, MODAL Y BARRA MÓVIL FIJA)
   ========================================================================== */

function inicializarInteraccionesUI() {
  // Respaldo para imágenes estáticas ya presentes en el HTML
  document.querySelectorAll("img").forEach(vincularRespaldoImagen);

  // Buscador instantáneo del catálogo
  dom.catalogSearch?.addEventListener("input", () => {
    estado.terminoBusqueda = dom.catalogSearch.value;
    renderizarGrillaCatalogo();
  });

  // Botón para limpiar búsqueda/filtros en estado vacío
  dom.resetCatalogBtn?.addEventListener("click", () => {
    estado.categoriaActiva = "Todos";
    estado.terminoBusqueda = "";
    if (dom.catalogSearch) dom.catalogSearch.value = "";
    renderizarPestanasCategorias();
    renderizarGrillaCatalogo();
  });

  // Acceso rápido al producto destacado desde el Hero
  dom.heroQuickDetailBtn?.addEventListener("click", () => {
    const prodId = dom.heroQuickDetailBtn.getAttribute("data-open-product");
    if (prodId) abrirModalProducto(prodId);
  });

  // Eventos del modal de detalle de producto
  dom.modalCloseBtn?.addEventListener("click", cerrarModalProducto);
  dom.modal?.addEventListener("click", (evento) => {
    if (evento.target === dom.modal) cerrarModalProducto();
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && estado.modalProductoId) {
      cerrarModalProducto();
    }
  });

  dom.modalOrderNowBtn?.addEventListener("click", () => {
    if (!estado.modalProductoId) return;
    agregarProductoAlCarrito(estado.modalProductoId, estado.modalCantidadElegida, true);
    cerrarModalProducto();
    dom.orderSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  dom.modalAddContinueBtn?.addEventListener("click", () => {
    if (!estado.modalProductoId) return;
    const producto = obtenerProductoPorId(estado.modalProductoId);
    agregarProductoAlCarrito(estado.modalProductoId, estado.modalCantidadElegida, true);
    cerrarModalProducto();
    if (producto) {
      mostrarToast(`Actualizado: ${estado.modalCantidadElegida}x ${producto.nombre}`);
    }
  });

  // Ocultar barra móvil fija cuando el usuario ya está viendo la sección de pedido
  if (dom.mobileStickyBar && dom.orderSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          dom.mobileStickyBar?.classList.toggle("is-dismissed", entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(dom.orderSection);
  }

  // Desplazamiento suave a la sección de pedido
  dom.scrollOrderTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (evento) => {
      if (!dom.orderSection) return;
      evento.preventDefault();
      dom.orderSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Botón para vaciar todos los productos del carrito de una sola vez
  dom.clearCartBtn?.addEventListener("click", () => {
    estado.carrito = [];
    renderizarCarrito();
    renderizarGrillaCatalogo();
    mostrarToast("Se vació tu carrito");
  });

  // Volver al catálogo desde la confirmación limpiando estado visual
  dom.backToCatalogBtn?.addEventListener("click", () => {
    dom.confirmationCard?.classList.add("is-hidden");
    dom.form?.classList.remove("is-hidden");
  });
}

/* ==========================================================================
   13. INICIALIZACIÓN GLOBAL
   ========================================================================== */
function inicializarAplicacion() {
  renderizarPestanasCategorias();
  renderizarGrillaCatalogo();
  renderizarCarrito();
  inicializarSelectorUbigeo();
  inicializarValidacionEnVivo();
  inicializarEnvioFormulario();
  inicializarInteraccionesUI();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarAplicacion);
} else {
  inicializarAplicacion();
}
