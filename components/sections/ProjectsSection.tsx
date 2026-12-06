"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  TailwindCss,
  Gsap,
  React as ReactSvg,
  Laravel,
  Python,
  ScikitLearn,
  Numpy,
  Supabase,
  Typescript,
  Github,
  Jupyter,
} from "@thesvg/react";
import { NextjsIcon } from "@/components/icons/NextjsIcon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: { name: string; icon: React.ComponentType<{ className?: string }> }[];
  color: string;
  img: string | null;
  demoUrl: string | null;
  githubUrl: string;
}

const projects: ProjectItem[] = [
  {
    id: "01",
    title: "PunoMóvil — Transporte Inteligente",
    category: "Full Stack / Mapas & Movilidad",
    description:
      "Plataforma web inteligente de transporte público para toda la región Puno (urbano, interurbano, interprovincial y lacustre) con mapas interactivos, escáner QR y analítica.",
    technologies: [
      { name: "Next.js", icon: NextjsIcon },
      { name: "TypeScript", icon: Typescript },
      { name: "Supabase", icon: Supabase },
      { name: "TailwindCSS", icon: TailwindCss },
    ],
    color: "from-emerald-500/20 to-cyan-500/20",
    img: null,
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/puno-movil",
  },
  {
    id: "02",
    title: "Statcont — Consultoría Empresarial",
    category: "Full Stack / Co-fundador",
    description:
      "Plataforma web de alto rendimiento para agencia de consultoría con diseño minimalista, animaciones GSAP, arquitectura moderna y presencia de marca.",
    technologies: [
      { name: "Next.js", icon: NextjsIcon },
      { name: "TypeScript", icon: Typescript },
      { name: "TailwindCSS", icon: TailwindCss },
      { name: "GSAP", icon: Gsap },
    ],
    color: "from-blue-500/20 to-purple-500/20",
    img: "/projects/statcont.png",
    demoUrl: "https://landing-agency-statcont.vercel.app",
    githubUrl: "https://github.com/carlos5845/landing-agency",
  },
  {
    id: "03",
    title: "Facturación Electrónica (SUNAT)",
    category: "Full Stack / Backend Empresarial",
    description:
      "Sistema integral para emisión, gestión y envío de comprobantes electrónicos hacia SUNAT, con autenticación segura y paneles administrativos modernos.",
    technologies: [
      { name: "Laravel", icon: Laravel },
      { name: "React", icon: ReactSvg },
      { name: "TypeScript", icon: Typescript },
      { name: "TailwindCSS", icon: TailwindCss },
    ],
    color: "from-rose-500/20 to-red-600/20",
    img: null,
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/sistemadefacturacion",
  },
  {
    id: "04",
    title: "Catálogo Web — Cevichería Manolo’s",
    category: "Web App / Frontend Cinemático",
    description:
      "Plataforma gastronómica responsiva con carrusel interactivo, filtrado dinámico de platos, backend en Supabase y experiencia visual con GSAP.",
    technologies: [
      { name: "Next.js", icon: NextjsIcon },
      { name: "React", icon: ReactSvg },
      { name: "Supabase", icon: Supabase },
      { name: "GSAP", icon: Gsap },
    ],
    color: "from-orange-500/20 to-amber-500/20",
    img: "/projects/fondo-hero.png",
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/menu",
  },
  {
    id: "05",
    title: "Gestión de Inventario & Ventas",
    category: "Full Stack / Comercio & Analítica",
    description:
      "Aplicación web para administración integral de inventario, ventas, facturación y clientes con dashboards interactivos y sincronización en tiempo real.",
    technologies: [
      { name: "Next.js", icon: NextjsIcon },
      { name: "TypeScript", icon: Typescript },
      { name: "Supabase", icon: Supabase },
      { name: "TailwindCSS", icon: TailwindCss },
    ],
    color: "from-indigo-500/20 to-sky-500/20",
    img: null,
    demoUrl: "https://sistema-de-gestion.vercel.app/",
    githubUrl: "https://github.com/carlos5845/tienda-ofi",
  },
  {
    id: "06",
    title: "Red Neuronal Convolucional (LeNet)",
    category: "Inteligencia Artificial & Datos",
    description:
      "Implementación y entrenamiento de arquitectura neuronal convolucional LeNet en notebooks interactivos para clasificación de imágenes y aprendizaje profundo.",
    technologies: [
      { name: "Python", icon: Python },
      { name: "Jupyter", icon: Jupyter },
      { name: "Scikit-Learn", icon: ScikitLearn },
      { name: "NumPy", icon: Numpy },
    ],
    color: "from-teal-500/20 to-emerald-600/20",
    img: null,
    demoUrl: null,
    githubUrl: "https://github.com/carlos5845/letnet",
  },
];

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scrollEl = scrollRef.current;
      const container = containerRef.current;
      if (!scrollEl || !container) return;

      const getScrollAmount = () => {
        return -(scrollEl.scrollWidth - window.innerWidth);
      };

      // Create horizontal scroll tween
      const tween = gsap.to(scrollEl, {
        x: getScrollAmount,
        ease: "none",
      });

      // Pin and link to scroll
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
      });

      // Subtle parallax on project images
      const images = gsap.utils.toArray<HTMLElement>(".project-image-inner");
      images.forEach((img) => {
        gsap.to(img, {
          xPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${getScrollAmount() * -1}`,
            scrub: true,
          },
        });
      });

      return () => {
        tween.kill();
      };
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative h-screen bg-jungle-teal-950 text-foreground overflow-hidden flex items-center section"
    >
      <div className="absolute top-12 left-6 md:left-12 lg:left-24 z-20 mix-blend-difference">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">
          Proyectos <span className="text-primary font-light">Destacados</span>
        </h2>
      </div>

      <div
        ref={scrollRef}
        className="flex h-full w-max items-center px-6 md:px-12 lg:px-24 gap-12 md:gap-24 pt-24"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="w-[85vw] md:w-[60vw] lg:w-[45vw] h-[75vh] flex flex-col justify-start group shrink-0"
          >
            {/* Project Image / Placeholder */}
            <div className="relative w-full h-[45vh] md:h-[50vh] shrink-0 overflow-hidden rounded-2xl bg-muted border border-border">
              <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-background/40 backdrop-blur-sm flex flex-wrap items-center justify-center gap-3 p-4">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-medium text-sm hover:scale-105 transition-transform duration-300 shadow-lg"
                  >
                    Ver Demo <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-full font-medium text-sm hover:scale-105 transition-transform duration-300 shadow-lg"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>

              <div
                className={`project-image-inner w-[120%] h-full absolute top-0 -left-[10%] bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                {project.img ? (
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <div className="flex items-center gap-3 mb-4">
                      {project.technologies.slice(0, 3).map((t, idx) => {
                        const Icon = t.icon;
                        return (
                          <div
                            key={idx}
                            className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-background/50 backdrop-blur-md border border-border/50 flex items-center justify-center p-3 shadow-xl"
                          >
                            <Icon className="w-full h-full" />
                          </div>
                        );
                      })}
                    </div>
                    <span className="text-xl md:text-2xl font-heading font-bold text-foreground/80 max-w-xs">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Project Details */}
            <div className="flex flex-col md:flex-row justify-between items-start mt-6 gap-4">
              <div className="flex-1">
                <p className="text-xs md:text-sm font-mono text-primary mb-2 uppercase tracking-widest">
                  {project.category}
                </p>
                <h3 className="text-xl md:text-3xl font-heading font-bold text-foreground mb-3 text-balance">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground font-light max-w-md leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium px-4 py-2 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                    >
                      Ver Demo <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium px-4 py-2 rounded-full border border-border bg-secondary/70 text-foreground hover:border-primary/60 transition-colors"
                  >
                    <Github className="w-4 h-4" /> Código en GitHub
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 md:max-w-[260px] justify-start md:justify-end">
                {project.technologies.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 text-[10px] md:text-xs px-3 py-1 rounded-full border border-border text-foreground bg-secondary/50 backdrop-blur-sm"
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      {tech.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
