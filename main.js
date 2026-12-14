// Número de WhatsApp de Estética Infinita (sin espacios ni símbolos)
const WHATSAPP_NUMBER = "5491161247117";

// Base de datos con todas las categorías, especialistas y precios reales
const catalogoServicios = [
  {
    id: "faciales",
    categoria: "Tratamientos Faciales",
    especialista: "Iara",
    icono: "sparkles",
    items: [
      { nombre: "Limpieza facial profunda", precio: "$40.000" },
      { nombre: "Peelings químicos", precio: "$45.000" },
      { nombre: "Dermaplaning", precio: "$50.000" },
      { nombre: "Microneedling (dermapen)", precio: "$55.000" },
      { nombre: "Tratamientos para acné", precio: "$55.000" },
      { nombre: "Tratamientos para rosácea", precio: "$55.000" },
      { nombre: "Masajes faciales", precio: "$55.000" },
      { nombre: "Drenaje linfático facial", precio: "$55.000" }
    ]
  },
  {
    id: "alisados",
    categoria: "Alisados",
    especialista: "Iara",
    icono: "wind",
    items: [
      { nombre: "Cabello corto", precio: "$60.000" },
      { nombre: "Cabello medio", precio: "$70.000" },
      { nombre: "Cabello largo", precio: "$80.000" }
    ]
  },
  {
    id: "maquillaje",
    categoria: "Maquillaje",
    especialista: "Iara",
    icono: "wand-2",
    items: [
      { nombre: "Maquillaje social", precio: "$80.000" },
      { nombre: "Prueba de maquillaje", precio: "$40.000" }
    ]
  },
  {
    id: "cejas",
    categoria: "Cejas",
    especialista: "Iara",
    icono: "eye",
    items: [
      { nombre: "Laminado de cejas", precio: "$25.000" },
      { nombre: "Perfilado de cejas", precio: "$18.000" }
    ]
  },
  {
    id: "maderoterapia",
    categoria: "Maderoterapia",
    especialista: "Vanina",
    icono: "flower-2",
    items: [
      { nombre: "Relajantes · Cuerpo entero", precio: "$35.000" },
      { nombre: "Relajantes · Medio cuerpo", precio: "$20.000" },
      { nombre: "Reductores · Piernas y muslos", precio: "$30.000" },
      { nombre: "Reductores · Glúteos", precio: "$28.000" },
      { nombre: "Reductores · Abdomen, cintura y flancos", precio: "$30.000" },
      { nombre: "Reductores · Brazos", precio: "$20.000" },
      { nombre: "Reductores · Dos zonas", precio: "$40.000" },
      { nombre: "Reductores · Tres zonas", precio: "$45.000" }
    ]
  },
  {
    id: "pestanas",
    categoria: "Pestañas",
    especialista: "More",
    icono: "scan-eye",
    items: [
      { nombre: "Clásicas", precio: "$25.000" },
      { nombre: "Efecto rímel / húmedo", precio: "$27.000" },
      { nombre: "Volumen medio", precio: "$31.000" },
      { nombre: "Volumen ruso", precio: "$33.000" },
      { nombre: "Mega volumen", precio: "$34.000" },
      { nombre: "Extra mega largas", precio: "$36.000" },
      { nombre: "Brasileras", precio: "$30.000" },
      { nombre: "Árabe 3D", precio: "$33.000" },
      { nombre: "Hawaianas 4D", precio: "$34.000" },
      { nombre: "Griego 5D", precio: "$35.500" },
      { nombre: "Egipcio 6D", precio: "$37.000" }
    ]
  },
  {
    id: "pies",
    categoria: "Belleza de Pies",
    especialista: "Cami",
    icono: "footprints",
    items: [
      { nombre: "Belleza de pies", precio: "$20.000" },
      { nombre: "Pododestetismo (sin esmaltar)", precio: "$20.000" },
      { nombre: "Pododestetismo (con esmaltado semipermanente)", precio: "$23.000" }
    ]
  }
];

// Estado actual de los filtros
let categoriaActiva = "todas";
let especialistaActiva = "todas";

// Función que arma el link de WhatsApp con mensaje personalizado por servicio
function crearLinkWhatsApp(categoria, servicio, especialista) {
  const mensaje = `Hola Estética Infinita! Quisiera consultar por un turno para *${categoria} - ${servicio}* (con ${especialista}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

// Dibuja los botones superiores de categorías
function renderizarFiltrosCategoria() {
  const contenedorFiltros = document.getElementById("categoryFilters");
  const botonesHTML = [
    `<button class="filter-btn active" data-category="todas">Todos los servicios</button>`,
    ...catalogoServicios.map(
      (cat) => `<button class="filter-btn" data-category="${cat.id}">${cat.categoria}</button>`
    )
  ].join("");

  contenedorFiltros.innerHTML = botonesHTML;

  // Escuchar clics en cada botón de categoría
  contenedorFiltros.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      contenedorFiltros.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaActiva = btn.dataset.category;
      renderizarServicios();
    });
  });
}

// Dibuja las tarjetas de precios según los filtros elegidos
function renderizarServicios() {
  const contenedor = document.getElementById("servicesContainer");

  const filtrados = catalogoServicios.filter((cat) => {
    const coincideCategoria = categoriaActiva === "todas" || cat.id === categoriaActiva;
    const coincideEspecialista = especialistaActiva === "todas" || cat.especialista === especialistaActiva;
    return coincideCategoria && coincideEspecialista;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `
      <p style="grid-column: 1 / -1; text-align: center; color: var(--color-gris-texto); padding: 32px 0;">
        No hay servicios que coincidan con esa combinación de filtros. Probá seleccionando "Todas".
      </p>`;
    return;
  }

  contenedor.innerHTML = filtrados
    .map(
      (cat) => `
      <article class="category-card">
        <div class="category-header">
          <i data-lucide="${cat.icono}" class="category-icon"></i>
          <h3>${cat.categoria}</h3>
          <span class="specialist-badge">Especialista: ${cat.especialista}</span>
        </div>
        <ul class="price-list">
          ${cat.items
            .map(
              (item) => `
            <li>
              <span class="service-name">${item.nombre}</span>
              <div class="service-right">
                <span class="service-price">${item.precio}</span>
                <a href="${crearLinkWhatsApp(cat.categoria, item.nombre, cat.especialista)}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="book-link">
                  Turno
                </a>
              </div>
            </li>
          `
            )
            .join("")}
        </ul>
      </article>
    `
    )
    .join("");

  // Vuelve a activar los íconos recién dibujados
  lucide.createIcons();
}

// Inicializar toda la página cuando termina de cargar el HTML
document.addEventListener("DOMContentLoaded", () => {
  renderizarFiltrosCategoria();
  renderizarServicios();

  // Eventos para los filtros por especialista
  const botonesEspecialista = document.querySelectorAll("#specialistFilters .chip");
  botonesEspecialista.forEach((chip) => {
    chip.addEventListener("click", () => {
      botonesEspecialista.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      especialistaActiva = chip.dataset.specialist;
      renderizarServicios();
    });
  });

  // Acordeón de Preguntas Frecuentes
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const abierto = item.classList.contains("open");
      item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(!abierto));
    });
  });

  // Menú hamburguesa en celular
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Cerrar el menú móvil al hacer clic en un enlace
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });

  lucide.createIcons();
});