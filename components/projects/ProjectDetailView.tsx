"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Lightbulb,
  Monitor,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { ProjectDetail, TechLayer } from "@/lib/data/projects";
import { TechIcon } from "@/components/icons/TechIcon";
import { usePageTransition } from "@/components/providers/TransitionProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ProjectDetailViewProps {
  project: ProjectDetail;
  prevProject: ProjectDetail;
  nextProject: ProjectDetail;
}

const LAYER_ORDER: TechLayer[] = [
  "Frontend",
  "Backend & Datos",
  "IA & Ciencia de Datos",
  "Herramientas",
];

function MockupFrame({
  src,
  title,
  device,
  color,
  technologies,
  standalone = false,
}: {
  src: string | null;
  title: string;
  device: "desktop" | "mobile";
  color: string;
  technologies: ProjectDetail["technologies"];
  standalone?: boolean;
}) {
  const isMobile = device === "mobile";

  // Standalone 3D transparent device mockup (sin doble barra de ventana ni recortes)
  if (standalone && src) {
    return (
      <div className="relative w-full rounded-3xl border border-border/70 bg-card/40 overflow-hidden p-6 md:p-10 flex items-center justify-center">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${color} opacity-40`}
        />
        <div
          className={`relative w-full ${
            isMobile ? "h-[380px] md:h-[460px]" : "h-[300px] sm:h-[380px] md:h-[460px]"
          }`}
        >
          <Image
            src={src}
            alt={title}
            fill
            sizes="(max-width: 768px) 92vw, 45vw"
            className="object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-3xl border border-border bg-card/70 overflow-hidden shadow-2xl ${
        isMobile ? "max-w-sm mx-auto w-full" : "w-full"
      }`}
    >
      {/* Top device bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/80 bg-secondary/50">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-foreground/20" />
          <span className="w-3 h-3 rounded-full bg-foreground/20" />
          <span className="w-3 h-3 rounded-full bg-primary/70" />
        </div>
        <span className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider truncate">
          {isMobile ? (
            <Smartphone className="w-4 h-4 text-primary shrink-0" />
          ) : (
            <Monitor className="w-4 h-4 text-primary shrink-0" />
          )}
          {title}
        </span>
        <span className="w-10" />
      </div>

      {/* Screen area */}
      <div
        className={`relative w-full bg-gradient-to-br ${color} ${
          isMobile ? "aspect-[9/16] max-h-[460px]" : "aspect-video"
        } flex items-center justify-center overflow-hidden`}
      >
        {src ? (
          <Image
            src={src}
            alt={title}
            fill
            sizes={
              isMobile
                ? "(max-width: 768px) 80vw, 384px"
                : "(max-width: 1280px) 94vw, 760px"
            }
            className="object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-10 text-center gap-5">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {technologies.slice(0, 4).map((tech) => (
                <div
                  key={tech.name}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-background/60 backdrop-blur-md border border-border/70 flex items-center justify-center p-3 shadow-xl"
                >
                  <TechIcon iconKey={tech.iconKey} className="w-full h-full" />
                </div>
              ))}
            </div>
            <div className="space-y-1.5 max-w-md">
              <p className="text-lg md:text-xl font-heading font-bold text-foreground">
                {title}
              </p>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                Mockup / Captura en preparación
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { phase, navigateWithCurtain } = usePageTransition();
  const canReveal = phase === "revealing" || phase === "idle";

  const groupedTech = LAYER_ORDER.map((layer) => ({
    layer,
    items: project.technologies.filter((t) => t.layer === layer),
  })).filter((g) => g.items.length > 0);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateWithCurtain(href);
  };

  // 1. Subtle, immediate Full-Screen Hero micro-zoom (zero delay, no clip inset)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-zoom-target", { scale: 1 });
        gsap.set(".hero-scroll-cue", { y: 0, opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!canReveal) {
          gsap.set(".hero-zoom-target", { scale: 1.04 });
          gsap.set(".hero-scroll-cue", { y: 10, opacity: 0 });
          return;
        }

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
        });

        tl.fromTo(
          ".hero-zoom-target",
          { scale: 1.04 },
          { scale: 1, duration: 0.9, ease: "power2.out" },
          0,
        ).fromTo(
          ".hero-scroll-cue",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
          0.35,
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [canReveal, project.slug] },
  );

  // 2. Calm Scroll-Triggered Reveals for ALL information sections below the hero image
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Garantizar imagen 100% nítida (sin sombreado) al llegar al tope
        gsap.set(".hero-cover-veil", { opacity: 0 });
        gsap.set(".hero-parallax-layer", { scale: 1, yPercent: 0 });

        if (!canReveal) return;

        // Rising sheet depth effect: solo comienza a atenuar cuando el usuario hace scroll
        const coverTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".project-content-sheet",
            start: "top 90%",
            end: "top 15%",
            scrub: 1,
          },
        });

        coverTl
          .to(
            ".hero-parallax-layer",
            {
              scale: 1.05,
              yPercent: 5,
              ease: "none",
            },
            0,
          )
          .to(
            ".hero-cover-veil",
            {
              opacity: 0.6,
              ease: "none",
            },
            0,
          )
          .to(
            ".hero-scroll-cue",
            {
              opacity: 0,
              y: -12,
              ease: "none",
            },
            0,
          );

        // Tranquil entrance for the project header (appears only when scrolling down)
        gsap.fromTo(
          ".project-hero-item",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".project-hero",
              start: "top 86%",
              once: true,
            },
          },
        );

        // Tranquil reveal for each section container
        const sections = gsap.utils.toArray<HTMLElement>(".project-reveal-section");
        sections.forEach((sec) => {
          gsap.fromTo(
            sec,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.05,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 86%",
                once: true,
              },
            },
          );
        });

        // Batched gentle entrance for cards across grids (ScrollTrigger.batch)
        gsap.set(".project-stagger-card", { y: 24, opacity: 0 });
        ScrollTrigger.batch(".project-stagger-card", {
          start: "top 88%",
          once: true,
          interval: 0.12,
          batchMax: 4,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.1,
              ease: "power2.out",
              overwrite: true,
            }),
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [canReveal, project.slug] },
  );

  return (
    <article
      ref={containerRef}
      className="min-h-screen bg-onyx-950 text-foreground"
    >
      {/* FULL-SCREEN STICKY HERO IMAGE (ocupa todo el espacio debajo del Navbar, sin superponerse) */}
      <section
        aria-label={`Imagen principal de ${project.title}`}
        className="project-fullscreen-hero sticky top-0 z-0 w-full h-dvh pt-24 overflow-hidden bg-onyx-950"
      >
        <div
          className={`hero-parallax-layer relative w-full h-full ${
            project.coverImage ? "bg-onyx-950" : `bg-gradient-to-br ${project.color}`
          } flex items-center justify-center overflow-hidden will-change-transform`}
        >
          <div className="hero-zoom-target relative w-full h-full flex items-center justify-center will-change-transform">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-10 text-center gap-6">
                <div className="flex flex-wrap items-center justify-center gap-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <div
                      key={tech.name}
                      className="w-16 h-16 md:w-24 md:h-24 rounded-3xl bg-background/55 backdrop-blur-md border border-border/70 flex items-center justify-center p-4 shadow-2xl"
                    >
                      <TechIcon iconKey={tech.iconKey} className="w-full h-full" />
                    </div>
                  ))}
                </div>
                <p className="text-2xl md:text-4xl font-heading font-bold text-foreground/90 max-w-2xl">
                  {project.title}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Velo progresivo al ser cubierta por la capa inferior */}
        <div className="hero-cover-veil pointer-events-none absolute inset-0 bg-onyx-950 opacity-0" />

        {/* Sutil degradado inferior para fundir con el borde de la capa */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-onyx-950/80 via-onyx-950/30 to-transparent" />

        {/* Indicador tranquilo de scroll */}
        <div className="hero-scroll-cue pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.28em] text-foreground/80">
          <span>Desliza para explorar</span>
          <ArrowDown className="w-4 h-4 text-primary animate-bounce" />
        </div>
      </section>

      {/* CAPA ELEVABLE DE CONTENIDO (sube sobre la imagen y la oculta progresivamente) */}
      <div className="project-content-sheet relative z-10 bg-onyx-950 pb-28 border-t border-border/70 shadow-[0_-30px_90px_rgba(0,0,0,0.8)]">
        <div className="w-full max-w-[94vw] xl:max-w-[90vw] 2xl:max-w-[1620px] mx-auto px-4 md:px-10 lg:px-14 pt-16 md:pt-24 space-y-24 md:space-y-28">
        {/* 1. HERO DE INFORMACIÓN & ENLACES PRINCIPALES */}
        <header className="project-hero space-y-8">
          <div className="project-hero-item flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projects"
              onClick={(e) => handleLinkClick(e, "/#projects")}
              className="inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a Proyectos
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="text-xs md:text-sm font-mono uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary">
                {project.status}
              </span>
              <span className="text-xs md:text-sm font-mono text-muted-foreground px-3.5 py-1.5 rounded-full border border-border bg-secondary/40">
                #{project.id} · {project.year}
              </span>
            </div>
          </div>

          <div className="space-y-5 max-w-5xl">
            <p className="project-hero-item text-xs md:text-base font-mono uppercase tracking-[0.28em] text-primary">
              {project.category}
            </p>
            <h1 className="project-hero-item text-4xl sm:text-5xl md:text-7xl lg:text-[5.25rem] font-heading font-bold leading-[1.06] tracking-tight text-balance">
              {project.title}
            </h1>
            <p className="project-hero-item text-lg md:text-2xl text-muted-foreground font-light leading-relaxed max-w-4xl">
              {project.tagline}
            </p>
          </div>

          {/* Botones protagonistas: URL de Demo + Repositorio GitHub */}
          <div className="project-hero-item flex flex-wrap items-center gap-4 pt-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-sm md:text-base hover:opacity-90 transition-opacity shadow-xl"
              >
                Ver Proyecto en Vivo
                <ArrowUpRight className="w-5 h-5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-border bg-card hover:border-primary/60 text-foreground font-semibold text-sm md:text-base transition-colors"
            >
              <TechIcon iconKey="github" className="w-5 h-5" />
              Repositorio en GitHub
              <ArrowUpRight className="w-5 h-5 opacity-70" />
            </a>
          </div>
        </header>

        {/* 2. FICHA TÉCNICA RÁPIDA */}
        <section
          aria-label="Ficha técnica del proyecto"
          className="project-reveal-section project-meta grid grid-cols-2 md:grid-cols-4 gap-6 p-7 md:p-10 rounded-3xl border border-border bg-card/40"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
              Rol
            </p>
            <p className="text-base md:text-xl font-semibold text-foreground">
              {project.role}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
              Año
            </p>
            <p className="text-base md:text-xl font-semibold text-foreground">
              {project.year}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
              Tipo
            </p>
            <p className="text-base md:text-xl font-semibold text-foreground">
              {project.type}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
              Estado
            </p>
            <p className="text-base md:text-xl font-semibold text-primary">
              {project.status}
            </p>
          </div>
        </section>

        {/* 3. CONTEXTO, PROBLEMA Y SOLUCIÓN */}
        <section className="project-reveal-section project-context space-y-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-primary">
            <Target className="w-4 h-4" />
            <span>01 · Contexto & Enfoque</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="project-stagger-card p-8 md:p-10 rounded-3xl border border-border bg-card/40 space-y-4">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                El Problema
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
                {project.problem}
              </p>
            </div>
            <div className="project-stagger-card p-8 md:p-10 rounded-3xl border border-primary/30 bg-primary/5 space-y-4">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                La Solución
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
                {project.solution}
              </p>
            </div>
          </div>
        </section>

        {/* 4. MÓDULOS Y FUNCIONALIDADES CLAVE */}
        <section className="project-reveal-section project-features space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-primary">
              <Sparkles className="w-4 h-4" />
              <span>02 · Funcionalidades Clave</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Módulos Principales
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.features.map((feature, index) => (
              <div
                key={feature.title}
                className="project-stagger-card p-7 md:p-9 rounded-3xl border border-border bg-card/40 flex items-start gap-5"
              >
                <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/30 text-primary flex items-center justify-center shrink-0 font-mono text-sm font-bold">
                  0{index + 1}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. ARQUITECTURA Y STACK TECNOLÓGICO */}
        <section className="project-reveal-section project-stack space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-primary">
              <Layers className="w-4 h-4" />
              <span>03 · Stack Tecnológico</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Tecnologías y Arquitectura
            </h2>
          </div>

          <div className="space-y-8">
            {groupedTech.map(({ layer, items }) => (
              <div key={layer} className="space-y-4">
                <h3 className="text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground">
                  {layer}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((tech) => (
                    <div
                      key={tech.name}
                      className="project-stagger-card p-6 md:p-7 rounded-2xl border border-border bg-card/50 flex items-start gap-4"
                    >
                      <div className="w-13 h-13 rounded-2xl bg-secondary/70 border border-border flex items-center justify-center p-2.5 shrink-0">
                        <TechIcon iconKey={tech.iconKey} className="w-full h-full" />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-lg font-heading font-semibold text-foreground">
                          {tech.name}
                        </p>
                        <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed">
                          {tech.reason}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. GALERÍA DE MOCKUPS */}
        <section className="project-reveal-section project-mockups space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-primary">
              <Monitor className="w-4 h-4" />
              <span>04 · Vistas & Mockups</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Galería del Producto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {project.mockups.map((mockup) => (
              <figure key={mockup.title} className="project-stagger-card space-y-4">
                <MockupFrame
                  src={mockup.src}
                  title={mockup.title}
                  device={mockup.device}
                  color={project.color}
                  technologies={project.technologies}
                  standalone={mockup.standalone}
                />
                <figcaption className="px-1 space-y-1">
                  <p className="text-base md:text-lg font-medium text-foreground">
                    {mockup.title}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground font-light">
                    {mockup.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 7. IMPACTO Y RESULTADOS */}
        <section className="project-reveal-section project-impact space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-primary">
              <TrendingUp className="w-4 h-4" />
              <span>05 · Impacto & Resultados</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Valor Entregado
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.impact.map((item) => (
              <div
                key={item.label}
                className="project-stagger-card p-8 md:p-10 rounded-3xl border border-border bg-card/50 space-y-4"
              >
                <p className="text-4xl md:text-5xl font-heading font-bold text-primary">
                  {item.metric}
                </p>
                <p className="text-sm md:text-base font-mono uppercase tracking-wider text-foreground">
                  {item.label}
                </p>
                <p className="text-base text-muted-foreground font-light leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. RETOS TÉCNICOS Y APRENDIZAJES */}
        <section className="project-reveal-section project-challenges space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-primary">
              <Wrench className="w-4 h-4" />
              <span>06 · Ingeniería & Decisiones</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Retos Técnicos y Soluciones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.challenges.map((item, idx) => (
              <div
                key={idx}
                className="project-stagger-card p-8 md:p-10 rounded-3xl border border-border bg-card/40 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <Lightbulb className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
                      Desafío
                    </p>
                    <p className="text-lg md:text-xl font-medium text-foreground">
                      {item.challenge}
                    </p>
                  </div>
                </div>
                <div className="pt-5 border-t border-border/70 flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
                      Resolución
                    </p>
                    <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed">
                      {item.resolution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. NAVEGACIÓN SIGUIENTE / ANTERIOR + CTA DE CONTACTO */}
        <footer className="project-reveal-section project-nav pt-14 border-t border-border space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href={`/proyectos/${prevProject.slug}`}
              onClick={(e) => handleLinkClick(e, `/proyectos/${prevProject.slug}`)}
              className="group p-7 md:p-9 rounded-3xl border border-border bg-card/40 hover:border-primary/60 transition-colors flex flex-col gap-2"
            >
              <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4" /> Proyecto Anterior
              </span>
              <span className="text-xl md:text-2xl font-heading font-bold text-foreground">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/proyectos/${nextProject.slug}`}
              onClick={(e) => handleLinkClick(e, `/proyectos/${nextProject.slug}`)}
              className="group p-7 md:p-9 rounded-3xl border border-border bg-card/40 hover:border-primary/60 transition-colors flex flex-col gap-2 md:items-end md:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-mono uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                Siguiente Proyecto <ArrowRight className="w-4 h-4" />
              </span>
              <span className="text-xl md:text-2xl font-heading font-bold text-foreground">
                {nextProject.title}
              </span>
            </Link>
          </div>

          <div className="p-9 md:p-12 rounded-3xl border border-primary/30 bg-primary/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs md:text-sm font-mono uppercase tracking-widest text-primary">
                ¿Te interesa un proyecto similar?
              </p>
              <h3 className="text-2xl md:text-4xl font-heading font-bold text-foreground">
                Construyamos tu próxima solución digital
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/51907930586?text=${encodeURIComponent(
                  `Hola Carlos, vi tu proyecto "${project.title}" en tu portafolio y me gustaría conversar contigo.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm md:text-base hover:opacity-90 transition-opacity"
              >
                Contactar <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/#projects"
                onClick={(e) => handleLinkClick(e, "/#projects")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border bg-card text-foreground font-semibold text-sm md:text-base hover:border-primary/60 transition-colors"
              >
                Ver todos los proyectos
              </Link>
            </div>
          </div>
        </footer>
        </div>
      </div>
    </article>
  );
}
