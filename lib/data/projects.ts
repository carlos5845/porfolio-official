export type TechIconKey =
  | "nextjs"
  | "typescript"
  | "supabase"
  | "tailwindcss"
  | "gsap"
  | "react"
  | "laravel"
  | "python"
  | "jupyter"
  | "scikitlearn"
  | "numpy"
  | "github";

export type TechLayer =
  | "Frontend"
  | "Backend & Datos"
  | "IA & Ciencia de Datos"
  | "Herramientas";

export interface ProjectTechnology {
  name: string;
  iconKey: TechIconKey;
  layer: TechLayer;
  reason: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectMockup {
  src: string | null;
  title: string;
  caption: string;
  device: "desktop" | "mobile";
}

export interface ProjectImpact {
  metric: string;
  label: string;
  detail: string;
}

export interface ProjectChallenge {
  challenge: string;
  resolution: string;
}

export interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  type: string;
  status: "En Producción" | "Open Source" | "Investigación" | "En Desarrollo";
  shortDescription: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  technologies: ProjectTechnology[];
  coverImage: string | null;
  mockups: ProjectMockup[];
  impact: ProjectImpact[];
  challenges: ProjectChallenge[];
  color: string;
  demoUrl: string | null;
  githubUrl: string;
}

export const PROJECTS: ProjectDetail[] = [
  {
    id: "01",
    slug: "puno-movil",
    title: "PunoMóvil — Transporte Inteligente",
    tagline:
      "Plataforma web de movilidad inteligente para conectar el transporte urbano, interurbano, interprovincial y lacustre de toda la región Puno.",
    category: "Full Stack / Mapas & Movilidad",
    year: "2026",
    role: "Arquitecto Full Stack",
    type: "Plataforma Web Geoespacial",
    status: "Open Source",
    shortDescription:
      "Plataforma web inteligente de transporte público para toda la región Puno (urbano, interurbano, interprovincial y lacustre) con mapas interactivos, escáner QR y analítica.",
    problem:
      "Los pasajeros en la región Puno carecen de una fuente centralizada y confiable para consultar rutas urbanas, salidas interprovinciales, tarifas referenciales y conexiones lacustres en el Lago Titicaca.",
    solution:
      "Se diseñó una aplicación web moderna con Next.js, mapas vectoriales interactivos (MapLibre GL + Turf.js), verificación de unidades mediante códigos QR y backend estructurado en Supabase.",
    features: [
      {
        title: "Mapa Interactivo Regional",
        description:
          "Visualización geoespacial de rutas urbanas, interurbanas, interprovinciales y lacustres entre Puno, Juliaca, Ilave y Desaguadero.",
      },
      {
        title: "Validación y Escáner QR",
        description:
          "Identificación rápida de unidades y conductores con lectura QR integrada directamente desde el navegador.",
      },
      {
        title: "Panel de Analítica y Tarifario",
        description:
          "Tablas dinámicas con filtros avanzados y gráficos de operación para comparar frecuencias y tarifas.",
      },
      {
        title: "Asistente y Arquitectura Modular",
        description:
          "Estado global predecible, validaciones estrictas de formularios y preparación para asistencia inteligente.",
      },
    ],
    technologies: [
      {
        name: "Next.js",
        iconKey: "nextjs",
        layer: "Frontend",
        reason: "Enrutamiento App Router, SSR y rendimiento optimizado.",
      },
      {
        name: "TypeScript",
        iconKey: "typescript",
        layer: "Frontend",
        reason: "Tipado estricto para modelos geoespaciales, rutas y tarifas.",
      },
      {
        name: "Supabase",
        iconKey: "supabase",
        layer: "Backend & Datos",
        reason: "Base de datos PostgreSQL, autenticación y sincronización SSR.",
      },
      {
        name: "TailwindCSS",
        iconKey: "tailwindcss",
        layer: "Frontend",
        reason: "Interfaz adaptable con enfoque mobile-first para pasajeros.",
      },
    ],
    coverImage: null,
    mockups: [
      {
        src: null,
        title: "Mapa de Rutas Regionales",
        caption:
          "Vista principal del mapa interactivo con trazado de corredores urbanos e interprovinciales.",
        device: "desktop",
      },
      {
        src: null,
        title: "Escáner QR y Ficha de Unidad",
        caption:
          "Experiencia móvil para escanear unidades y verificar información del servicio en segundos.",
        device: "mobile",
      },
    ],
    impact: [
      {
        metric: "4 Modalidades",
        label: "Cobertura de Transporte",
        detail: "Urbano, interurbano, interprovincial y lacustre integrados en una sola plataforma.",
      },
      {
        metric: "100% Web",
        label: "Acceso sin Instalación",
        detail: "Escáner QR y mapas vectoriales fluidos directamente desde el navegador móvil.",
      },
      {
        metric: "Tiempo Real",
        label: "Consulta Centralizada",
        detail: "Reduce la incertidumbre de rutas, paraderos y tarifas para usuarios locales y turistas.",
      },
    ],
    challenges: [
      {
        challenge: "Renderizado fluido de múltiples capas geográficas en dispositivos móviles.",
        resolution:
          "Se integró MapLibre GL junto a cálculos geoespaciales livianos con Turf.js y carga modular de capas.",
      },
      {
        challenge: "Consistencia de datos entre empresas, rutas, unidades y tarifas.",
        resolution:
          "Se modeló un esquema relacional normalizado en Supabase con validación Zod en cliente y servidor.",
      },
    ],
    color: "from-emerald-500/20 to-cyan-500/20",
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/puno-movil",
  },
  {
    id: "02",
    slug: "statcont",
    title: "Statcont — Consultoría Empresarial",
    tagline:
      "Presencia digital de alto rendimiento para agencia de consultoría contable, financiera y tecnológica con identidad minimalista.",
    category: "Full Stack / Co-fundador",
    year: "2026",
    role: "Co-fundador & Frontend Lead",
    type: "Landing Corporativa",
    status: "En Producción",
    shortDescription:
      "Plataforma web de alto rendimiento para agencia de consultoría con diseño minimalista, animaciones GSAP, arquitectura moderna y presencia de marca.",
    problem:
      "La agencia necesitaba proyectar autoridad corporativa y captar clientes empresariales mediante un sitio rápido, memorable y con contacto directo automatizado.",
    solution:
      "Se construyó una experiencia editorial en Next.js + TailwindCSS con coreografía de animaciones GSAP y envío automatizado de correos con Nodemailer.",
    features: [
      {
        title: "Narrativa Visual & Animaciones GSAP",
        description:
          "Transiciones cuidadas y microinteracciones fluidas que refuerzan la identidad premium de la marca.",
      },
      {
        title: "Contacto Corporativo Automatizado",
        description:
          "Formulario integrado con servidor de correo para recibir consultas comerciales sin fricción.",
      },
      {
        title: "SEO y Rendimiento en Vercel",
        description:
          "Páginas optimizadas con tiempos de carga mínimos y diseño completamente responsivo.",
      },
    ],
    technologies: [
      {
        name: "Next.js",
        iconKey: "nextjs",
        layer: "Frontend",
        reason: "Generación estática, SEO técnico y despliegue instantáneo en Vercel.",
      },
      {
        name: "TypeScript",
        iconKey: "typescript",
        layer: "Frontend",
        reason: "Mantenimiento seguro de componentes y endpoints de contacto.",
      },
      {
        name: "TailwindCSS",
        iconKey: "tailwindcss",
        layer: "Frontend",
        reason: "Sistema de diseño coherente, minimalista y adaptable.",
      },
      {
        name: "GSAP",
        iconKey: "gsap",
        layer: "Herramientas",
        reason: "Animaciones de entrada y scroll de precisión a 60fps.",
      },
    ],
    coverImage: "/projects/statcont.png",
    mockups: [
      {
        src: "/projects/statcont.png",
        title: "Portada Corporativa Statcont",
        caption: "Hero principal con jerarquía tipográfica clara y propuesta de valor inmediata.",
        device: "desktop",
      },
      {
        src: null,
        title: "Vista Móvil & Conversión",
        caption: "Adaptación responsiva orientada a captación rápida de leads desde smartphones.",
        device: "mobile",
      },
    ],
    impact: [
      {
        metric: "En Vivo",
        label: "Despliegue en Producción",
        detail: "Publicado en Vercel con disponibilidad continua para clientes y prospectos.",
      },
      {
        metric: "60 FPS",
        label: "Fluidez de Interacción",
        detail: "Animaciones optimizadas mediante transformaciones GPU con GSAP.",
      },
      {
        metric: "Identidad",
        label: "Posicionamiento de Marca",
        detail: "Elevó la presentación comercial de la consultora frente a clientes corporativos.",
      },
    ],
    challenges: [
      {
        challenge: "Equilibrar animaciones llamativas con tiempos de carga rápidos.",
        resolution:
          "Se cargaron recursos optimizados con next/image y animaciones basadas exclusivamente en transforms y opacity.",
      },
      {
        challenge: "Garantizar la entrega confiable de formularios comerciales.",
        resolution:
          "Se implementó una ruta API dedicada con Nodemailer y validación de campos.",
      },
    ],
    color: "from-blue-500/20 to-purple-500/20",
    demoUrl: "https://landing-agency-statcont.vercel.app",
    githubUrl: "https://github.com/carlos5845/landing-agency",
  },
  {
    id: "03",
    slug: "facturacion-sunat",
    title: "Facturación Electrónica (SUNAT)",
    tagline:
      "Sistema empresarial para la emisión, administración y envío de comprobantes electrónicos cumpliendo el flujo de SUNAT.",
    category: "Full Stack / Backend Empresarial",
    year: "2026",
    role: "Desarrollador Full Stack",
    type: "Sistema SaaS / ERP",
    status: "Open Source",
    shortDescription:
      "Sistema integral para emisión, gestión y envío de comprobantes electrónicos hacia SUNAT, con autenticación segura y paneles administrativos modernos.",
    problem:
      "Pequeñas y medianas empresas requieren emitir boletas y facturas electrónicas de forma ordenada y trazable sin depender de procesos manuales propensos a errores tributarios.",
    solution:
      "Se desarrolló una aplicación monolítica moderna con Laravel + Inertia.js + React, integrando gestión de clientes, catálogo de productos, emisión estructurada y control de usuarios.",
    features: [
      {
        title: "Emisión de Comprobantes Electrónicos",
        description:
          "Flujo guiado desde el registro del cliente hasta la generación y envío de facturas a SUNAT.",
      },
      {
        title: "Arquitectura Laravel + Inertia + React",
        description:
          "Experiencia SPA sin sacrificar la robustez de rutas, seguridad y ORM del ecosistema Laravel.",
      },
      {
        title: "Panel Administrativo Modular",
        description:
          "Gestión de roles, permisos, series de comprobantes e historial de documentos emitidos.",
      },
    ],
    technologies: [
      {
        name: "Laravel",
        iconKey: "laravel",
        layer: "Backend & Datos",
        reason: "Lógica de negocio robusta, autenticación y gestión transaccional.",
      },
      {
        name: "React",
        iconKey: "react",
        layer: "Frontend",
        reason: "Formularios interactivos de facturación y tablas reactivas.",
      },
      {
        name: "TypeScript",
        iconKey: "typescript",
        layer: "Frontend",
        reason: "Seguridad de tipos en cálculos de IGV, subtotales y comprobantes.",
      },
      {
        name: "TailwindCSS",
        iconKey: "tailwindcss",
        layer: "Frontend",
        reason: "Interfaz limpia y componentes accesibles con Radix UI.",
      },
    ],
    coverImage: null,
    mockups: [
      {
        src: null,
        title: "Panel de Emisión de Facturas",
        caption: "Formulario de comprobantes con cálculo automático de impuestos y totales.",
        device: "desktop",
      },
      {
        src: null,
        title: "Historial y Estados SUNAT",
        caption: "Seguimiento centralizado de comprobantes emitidos, aceptados y anulados.",
        device: "desktop",
      },
    ],
    impact: [
      {
        metric: "SUNAT",
        label: "Flujo Estandarizado",
        detail: "Estructura alineada con el proceso real de facturación electrónica en Perú.",
      },
      {
        metric: "0 Errores",
        label: "Cálculo Automatizado",
        detail: "Elimina errores manuales en cálculo de IGV, descuentos y numeración correlativa.",
      },
      {
        metric: "SPA + SSR",
        label: "Experiencia Fluida",
        detail: "Combina la velocidad de React con la solidez del backend Laravel vía Inertia.",
      },
    ],
    challenges: [
      {
        challenge: "Mantener integridad transaccional en numeración y totales de comprobantes.",
        resolution:
          "Se centralizó la validación en el backend de Laravel con transacciones atómicas en base de datos.",
      },
      {
        challenge: "Construir formularios complejos con múltiples ítems sin pérdida de rendimiento.",
        resolution:
          "Se estructuraron componentes React controlados con Radix UI y cálculo reactivo en cliente.",
      },
    ],
    color: "from-rose-500/20 to-red-600/20",
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/sistemadefacturacion",
  },
  {
    id: "04",
    slug: "cevicheria-manolos",
    title: "Catálogo Web — Cevichería Manolo’s",
    tagline:
      "Carta digital gastronómica con estética cinemática, filtrado dinámico de platos y gestión de catálogo en Supabase.",
    category: "Web App / Frontend Cinemático",
    year: "2026",
    role: "Desarrollador Full Stack",
    type: "Catálogo Digital Interactivo",
    status: "Open Source",
    shortDescription:
      "Plataforma gastronómica responsiva con carrusel interactivo, filtrado dinámico de platos, backend en Supabase y experiencia visual con GSAP.",
    problem:
      "Las cartas tradicionales en PDF resultan incómodas en teléfonos móviles y no transmiten el atractivo visual de los platos ni permiten actualizar precios con agilidad.",
    solution:
      "Se creó una carta web interactiva con Next.js, animaciones GSAP y base de datos en Supabase que convierte la exploración del menú en una experiencia atractiva desde el móvil.",
    features: [
      {
        title: "Presentación Cinemática de Platos",
        description:
          "Fotografía protagonista combinada con animaciones suaves GSAP para destacar especialidades.",
      },
      {
        title: "Filtrado Dinámico por Categorías",
        description:
          "Navegación instantánea entre ceviches, platos calientes, bebidas y promociones.",
      },
      {
        title: "Catálogo Administrable en Supabase",
        description:
          "Permite actualizar disponibilidad, descripciones y precios sin recompilar el sitio.",
      },
    ],
    technologies: [
      {
        name: "Next.js",
        iconKey: "nextjs",
        layer: "Frontend",
        reason: "Carga veloz de imágenes y experiencia fluida en dispositivos móviles.",
      },
      {
        name: "React",
        iconKey: "react",
        layer: "Frontend",
        reason: "Interfaz interactiva para filtros y vista detallada de platos.",
      },
      {
        name: "Supabase",
        iconKey: "supabase",
        layer: "Backend & Datos",
        reason: "Almacenamiento estructurado de platos, categorías y precios.",
      },
      {
        name: "GSAP",
        iconKey: "gsap",
        layer: "Herramientas",
        reason: "Transiciones y carruseles fluidos con estética gastronómica.",
      },
    ],
    coverImage: "/projects/fondo-hero.png",
    mockups: [
      {
        src: "/projects/fondo-hero.png",
        title: "Hero Gastronómico",
        caption: "Portada inmersiva diseñada para abrir el apetito e invitar a explorar la carta.",
        device: "desktop",
      },
      {
        src: null,
        title: "Carta Móvil Interactiva",
        caption: "Navegación optimizada con una mano para clientes escaneando el QR en mesa.",
        device: "mobile",
      },
    ],
    impact: [
      {
        metric: "Mobile-First",
        label: "Lectura en Mesa",
        detail: "Reemplaza menús PDF estáticos por una experiencia táctil y rápida.",
      },
      {
        metric: "Dinámico",
        label: "Actualización Ágil",
        detail: "Cambios de precios y platos del día reflejados directamente desde Supabase.",
      },
      {
        metric: "Visual",
        label: "Diferenciación Local",
        detail: "Eleva la percepción digital del restaurante frente a competidores de la zona.",
      },
    ],
    challenges: [
      {
        challenge: "Mostrar fotografías gastronómicas de alta resolución sin penalizar redes móviles.",
        resolution:
          "Se aprovechó la optimización automática de Next.js Image con tamaños responsivos.",
      },
      {
        challenge: "Mantener transiciones suaves al cambiar de categoría de platos.",
        resolution:
          "Se encapsularon las animaciones con @gsap/react garantizando limpieza entre estados.",
      },
    ],
    color: "from-orange-500/20 to-amber-500/20",
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/menu",
  },
  {
    id: "05",
    slug: "gestion-inventario",
    title: "Gestión de Inventario & Ventas",
    tagline:
      "Aplicación web integral para administrar inventario, ventas, facturación y clientes con dashboards analíticos en tiempo real.",
    category: "Full Stack / Comercio & Analítica",
    year: "2025",
    role: "Desarrollador Full Stack",
    type: "Sistema de Gestión Comercial",
    status: "En Producción",
    shortDescription:
      "Aplicación web para administración integral de inventario, ventas, facturación y clientes con dashboards interactivos y sincronización en tiempo real.",
    problem:
      "Los negocios minoristas suelen perder control del stock por tallas/productos y carecen de visibilidad diaria sobre sus ventas e ingresos reales.",
    solution:
      "Se construyó una aplicación web desplegada en Vercel con Next.js, Supabase y gráficos Recharts para centralizar inventario, ventas, clientes y reportes ejecutivos.",
    features: [
      {
        title: "Control de Stock y Productos",
        description:
          "Alta, edición y seguimiento de existencias con alertas visuales de inventario bajo.",
      },
      {
        title: "Registro de Ventas y Facturación",
        description:
          "Actualización automática de stock al confirmar cada venta y registro histórico por cliente.",
      },
      {
        title: "Dashboard con Analítica Visual",
        description:
          "Indicadores y gráficos con Recharts para monitorear ingresos, rotación y productos más vendidos.",
      },
    ],
    technologies: [
      {
        name: "Next.js",
        iconKey: "nextjs",
        layer: "Frontend",
        reason: "Aplicación rápida, SSR seguro y despliegue continuo en Vercel.",
      },
      {
        name: "TypeScript",
        iconKey: "typescript",
        layer: "Frontend",
        reason: "Integridad en cálculos de stock, ventas y validaciones con Zod.",
      },
      {
        name: "Supabase",
        iconKey: "supabase",
        layer: "Backend & Datos",
        reason: "Persistencia relacional PostgreSQL y autenticación de administradores.",
      },
      {
        name: "TailwindCSS",
        iconKey: "tailwindcss",
        layer: "Frontend",
        reason: "Dashboard limpio con componentes accesibles y modo claro/oscuro.",
      },
    ],
    coverImage: null,
    mockups: [
      {
        src: null,
        title: "Dashboard de Ventas e Inventario",
        caption: "Resumen visual de métricas diarias, ingresos y niveles de stock.",
        device: "desktop",
      },
      {
        src: null,
        title: "Gestión de Clientes y Pedidos",
        caption: "Listado filtrable con formularios validados para operaciones rápidas.",
        device: "desktop",
      },
    ],
    impact: [
      {
        metric: "En Vivo",
        label: "Acceso desde la Nube",
        detail: "Desplegado en Vercel para operar desde cualquier equipo sin instalaciones locales.",
      },
      {
        metric: "Centralizado",
        label: "Inventario + Ventas",
        detail: "Unifica existencias, facturación y clientes en un único flujo operativo.",
      },
      {
        metric: "Analítica",
        label: "Decisiones con Datos",
        detail: "Gráficos interactivos que facilitan identificar tendencias de compra.",
      },
    ],
    challenges: [
      {
        challenge: "Validar formularios de inventario y ventas evitando registros inconsistentes.",
        resolution:
          "Se combinó React Hook Form con esquemas Zod compartidos y feedback inmediato.",
      },
      {
        challenge: "Presentar reportes claros tanto en pantallas grandes como en tablets.",
        resolution:
          "Se diseñaron contenedores responsivos con Recharts y tablas adaptables.",
      },
    ],
    color: "from-indigo-500/20 to-sky-500/20",
    demoUrl: "https://sistema-de-gestion.vercel.app/",
    githubUrl: "https://github.com/carlos5845/tienda-ofi",
  },
  {
    id: "06",
    slug: "lenet-ml",
    title: "Red Neuronal Convolucional (LeNet)",
    tagline:
      "Implementación, entrenamiento y evaluación experimental de la arquitectura convolucional LeNet en Python y Jupyter Notebook.",
    category: "Inteligencia Artificial & Datos",
    year: "2026",
    role: "Investigador & ML Developer",
    type: "Proyecto de Deep Learning",
    status: "Investigación",
    shortDescription:
      "Implementación y entrenamiento de arquitectura neuronal convolucional LeNet en notebooks interactivos para clasificación de imágenes y aprendizaje profundo.",
    problem:
      "Comprender a profundidad cómo las capas convolucionales, pooling y totalmente conectadas extraen patrones visuales requiere experimentar desde la arquitectura base.",
    solution:
      "Se desarrolló un entorno reproducible en Jupyter Notebook con Python para construir, entrenar, validar y visualizar métricas de desempeño de la arquitectura LeNet.",
    features: [
      {
        title: "Arquitectura Convolucional Completa",
        description:
          "Definición estructurada de bloques convolucionales, funciones de activación y submuestreo.",
      },
      {
        title: "Pipeline de Preprocesamiento y Entrenamiento",
        description:
          "Normalización de tensores, partición entrenamiento/validación y seguimiento por épocas.",
      },
      {
        title: "Evaluación y Métricas de Clasificación",
        description:
          "Análisis de precisión, curvas de pérdida y matriz de confusión para diagnosticar sobreajuste.",
      },
    ],
    technologies: [
      {
        name: "Python",
        iconKey: "python",
        layer: "IA & Ciencia de Datos",
        reason: "Ecosistema estándar para ciencia de datos y aprendizaje profundo.",
      },
      {
        name: "Jupyter",
        iconKey: "jupyter",
        layer: "Herramientas",
        reason: "Experimentación interactiva, documentación y visualización paso a paso.",
      },
      {
        name: "Scikit-Learn",
        iconKey: "scikitlearn",
        layer: "IA & Ciencia de Datos",
        reason: "Métricas de evaluación, particionado y análisis de clasificación.",
      },
      {
        name: "NumPy",
        iconKey: "numpy",
        layer: "IA & Ciencia de Datos",
        reason: "Operaciones matriciales y manipulación eficiente de tensores.",
      },
    ],
    coverImage: null,
    mockups: [
      {
        src: null,
        title: "Notebook de Arquitectura & Entrenamiento",
        caption: "Flujo reproducible con definición de capas, hiperparámetros y logs por época.",
        device: "desktop",
      },
      {
        src: null,
        title: "Curvas de Precisión y Validación",
        caption: "Visualización de convergencia y desempeño sobre el conjunto de prueba.",
        device: "desktop",
      },
    ],
    impact: [
      {
        metric: "Reproducible",
        label: "Investigación Documentada",
        detail: "Notebook estructurado que permite replicar experimentos y ajustar hiperparámetros.",
      },
      {
        metric: "Visión IA",
        label: "Base de Deep Learning",
        detail: "Consolida fundamentos sólidos en CNN aplicables a clasificación visual real.",
      },
      {
        metric: "Métricas",
        label: "Evaluación Rigurosa",
        detail: "Seguimiento cuantitativo de pérdida y exactitud para evitar overfitting.",
      },
    ],
    challenges: [
      {
        challenge: "Evitar sobreajuste al entrenar con conjuntos limitados de imágenes.",
        resolution:
          "Se ajustaron tasa de aprendizaje, normalización de entradas y monitoreo continuo sobre el set de validación.",
      },
      {
        challenge: "Mantener el experimento legible y fácil de auditar.",
        resolution:
          "Se organizó el notebook en etapas claras: datos, arquitectura, entrenamiento y evaluación.",
      },
    ],
    color: "from-teal-500/20 to-emerald-600/20",
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/letnet",
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectDetail;
  next: ProjectDetail;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  return { prev, next };
}
