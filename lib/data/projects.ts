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
  standalone?: boolean;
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
    coverImage: "/projects/puno-movil.png",
    mockups: [
      {
        src: "/projects/puno-movil.png",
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
    slug: "simaq",
    title: "SIMAQ — Sistema Multisucursal & Inventario Kardex",
    tagline:
      "Plataforma ERP multisucursal offline-first para gestión de repuestos de maquinaria, control de inventario Kardex, compras, ventas, lotes y transferencias entre almacenes.",
    category: "Full Stack / ERP Multisucursal & PWA",
    year: "2026",
    role: "Arquitecto Full Stack",
    type: "Sistema ERP & PWA Offline-First",
    status: "En Desarrollo",
    shortDescription:
      "SIMAQ es un sistema multisucursal de inventario de repuestos para maquinaria con control Kardex, trazabilidad por lotes, compras, ventas, operación PWA offline-first (Dexie) y seguridad con Passkeys y OTP.",
    problem:
      "Empresas de repuestos y maquinaria con múltiples sucursales y almacenes pierden trazabilidad en el movimiento de mercadería, enfrentan descuadres en transferencias y cajas, y se ven paralizadas ante caídas de conectividad.",
    solution:
      "Se diseñó SIMAQ sobre Laravel 13, Inertia.js v3 y React con un dominio de más de 80 modelos: inventario Kardex auditado, gestión por lotes, compras y ventas, transferencias con control de diferencias, sincronización offline-first mediante Dexie (IndexedDB) y autenticación con Passkeys, DNI y OTP.",
    features: [
      {
        title: "Inventario Kardex & Trazabilidad por Lotes",
        description:
          "Registro auditable de entradas, salidas, reservas, asignaciones de lotes, conteos cíclicos, ajustes y órdenes de ensamblaje de kits.",
      },
      {
        title: "Transferencias Multisucursal con Control de Diferencias",
        description:
          "Flujo completo de solicitudes, despachos, recepciones y registro formal de discrepancias entre sucursales y ubicaciones de almacén.",
      },
      {
        title: "Arquitectura PWA Offline-First & Sincronización",
        description:
          "Persistencia local con Dexie (IndexedDB), cola de operaciones dependientes y motor de detección/resolución de conflictos al reconectar.",
      },
      {
        title: "Seguridad Empresarial, Caja & Auditoría",
        description:
          "Autenticación por DNI, Passkeys (WebAuthn), 2FA/OTP, control de roles y permisos (Spatie RBAC), sesiones por dispositivo y cierres de caja versionados.",
      },
    ],
    technologies: [
      {
        name: "Laravel",
        iconKey: "laravel",
        layer: "Backend & Datos",
        reason: "Laravel 13 + PHP 8.3 para lógica transaccional, Kardex, RBAC, Fortify y auditoría.",
      },
      {
        name: "React",
        iconKey: "react",
        layer: "Frontend",
        reason: "Interfaz SPA reactiva vía Inertia.js v3 con componentes Radix UI y soporte PWA.",
      },
      {
        name: "TypeScript",
        iconKey: "typescript",
        layer: "Frontend",
        reason: "Tipado estricto compartido con validaciones Zod y capa local offline en Dexie.",
      },
      {
        name: "TailwindCSS",
        iconKey: "tailwindcss",
        layer: "Frontend",
        reason: "Sistema visual v4 ágil para paneles operativos de inventario, ventas y sucursales.",
      },
    ],
    coverImage: "/projects/simaq.png",
    mockups: [
      {
        src: "/mockups/sistema-multisucursal/desktop.png",
        title: "SIMAQ · Vista Escritorio",
        caption:
          "Panel principal de escritorio para gestionar productos, compras, ventas, almacenes y movimientos Kardex en tiempo real.",
        device: "desktop",
        standalone: true,
      },
      {
        src: "/mockups/sistema-multisucursal/mobile.png",
        title: "SIMAQ · Vista Móvil PWA",
        caption:
          "Interfaz móvil responsiva y offline-first para consultas rápidas de inventario, repuestos y operación en campo.",
        device: "mobile",
        standalone: true,
      },
    ],
    impact: [
      {
        metric: "+80 Modelos",
        label: "Dominio Empresarial",
        detail: "Arquitectura relacional normalizada que cubre inventario, Kardex, compras, ventas y caja.",
      },
      {
        metric: "Offline-First",
        label: "Continuidad Operativa",
        detail: "PWA con IndexedDB (Dexie) y cola de sincronización con manejo de conflictos.",
      },
      {
        metric: "100% Auditable",
        label: "Trazabilidad Multisucursal",
        detail: "Cada lote, transferencia, ajuste, cierre de caja y sesión queda registrada en auditoría.",
      },
    ],
    challenges: [
      {
        challenge: "Garantizar consistencia del Kardex y lotes al operar desde múltiples sucursales e incluso sin conexión.",
        resolution:
          "Se estructuró un motor de operaciones sincronizables con dependencias (SyncOperation) y tabla de conflictos, manteniendo transacciones atómicas en el servidor.",
      },
      {
        challenge: "Combinar máxima seguridad de acceso con rapidez operativa en mostrador y almacén.",
        resolution:
          "Se integró acceso por DNI, Passkeys (WebAuthn), recuperación OTP, control de dispositivos autorizados y gestión de sesiones activas por usuario.",
      },
    ],
    color: "from-sky-500/20 to-blue-600/20",
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/huarcaya",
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
    coverImage: "/projects/cevicheria-manolos.png",
    mockups: [
      {
        src: "/projects/cevicheria-manolos.png",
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
