"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/projects";
import { TechIcon } from "@/components/icons/TechIcon";
import { usePageTransition } from "@/components/providers/TransitionProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { navigateWithCurtain } = usePageTransition();

  const handleOpenProject = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateWithCurtain(`/proyectos/${slug}`);
  };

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
        {PROJECTS.map((project) => (
          <Link
            key={project.id}
            href={`/proyectos/${project.slug}`}
            onClick={(e) => handleOpenProject(e, project.slug)}
            className="w-[85vw] md:w-[60vw] lg:w-[45vw] h-[75vh] flex flex-col justify-start group shrink-0 focus:outline-none"
          >
            {/* Project Image / Placeholder */}
            <div className="relative w-full h-[45vh] md:h-[50vh] shrink-0 overflow-hidden rounded-2xl bg-muted border border-border group-hover:border-primary/60 transition-colors duration-300">
              <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-background/40 backdrop-blur-sm flex items-center justify-center p-4">
                <span className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium text-sm group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  Ver Caso de Estudio <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div
                className={`project-image-inner w-[120%] h-full absolute top-0 -left-[10%] bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                {project.coverImage ? (
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <div className="flex items-center gap-3 mb-4">
                      {project.technologies.slice(0, 3).map((t) => (
                        <div
                          key={t.name}
                          className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-background/50 backdrop-blur-md border border-border/50 flex items-center justify-center p-3 shadow-xl"
                        >
                          <TechIcon iconKey={t.iconKey} className="w-full h-full" />
                        </div>
                      ))}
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
                <h3 className="text-xl md:text-3xl font-heading font-bold text-foreground mb-3 text-balance group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground font-light max-w-md leading-relaxed">
                  {project.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-xs md:text-sm font-mono uppercase tracking-wider text-primary group-hover:translate-x-1 transition-transform">
                  Explorar proyecto <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div className="flex flex-wrap gap-2 md:max-w-[260px] justify-start md:justify-end">
                {project.technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 text-[10px] md:text-xs px-3 py-1 rounded-full border border-border text-foreground bg-secondary/50 backdrop-blur-sm"
                  >
                    <TechIcon iconKey={tech.iconKey} className="w-3.5 h-3.5 shrink-0" />
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
