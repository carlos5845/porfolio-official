"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export function HeroSection() {
  const container = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const split = new SplitText(".title", {
        type: "chars, words",
      });
      const introSplit = new SplitText(".intro-logo", {
        type: "chars",
      });
      let dynamicSplit: SplitText | null = null;
      let rotatorTl: gsap.core.Timeline | null = null;

      const words = [
        "CARLOS DAVID",
        "FULL STACK",
        "BACKEND DEV",
        "DATOS & IA",
        "ING. DE SISTEMAS",
        "SOFTWARE DEV",
      ];

      let currentIndex = 0;
      let isHeroVisible = true;

      const animateNextWord = () => {
        const dynamicWordEl = document.querySelector(".dynamic-word");
        if (!dynamicWordEl) return;

        if (dynamicSplit) {
          dynamicSplit.revert();
        }

        dynamicWordEl.textContent = words[currentIndex];
        dynamicSplit = new SplitText(dynamicWordEl, { type: "chars" });

        rotatorTl = gsap.timeline({
          paused: !isHeroVisible,
          onComplete: () => {
            currentIndex = (currentIndex + 1) % words.length;
            animateNextWord();
          },
        });

        rotatorTl
          .fromTo(
            dynamicSplit.chars,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.03,
              ease: "power3.out",
            },
          )
          .to(
            dynamicSplit.chars,
            {
              y: -60,
              opacity: 0,
              duration: 0.5,
              stagger: 0.02,
              ease: "power2.in",
            },
            "+=1.8",
          );
      };

      // Pausar rotador infinito cuando el Hero no está visible para ahorrar CPU/GPU
      const visibilityTrigger = ScrollTrigger.create({
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => {
          isHeroVisible = false;
          rotatorTl?.pause();
        },
        onEnterBack: () => {
          isHeroVisible = true;
          rotatorTl?.play();
        },
      });

      // Intro Cinematic Curtain Animation
      const tl = gsap.timeline();

      // Bloquear scroll durante la animación
      document.body.style.overflow = "hidden";

      tl.set(".intro-logo", { opacity: 1 })
        .fromTo(
          introSplit.chars,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.045,
            duration: 0.55,
            ease: "power3.out",
          },
        )
        .to(
          introSplit.chars,
          {
            opacity: 0,
            y: -24,
            stagger: 0.025,
            duration: 0.4,
            ease: "power2.in",
          },
          "+=0.35",
        )
        .to(".intro-panel", {
          yPercent: -100,
          stagger: 0.08,
          duration: 1.2,
          ease: "power4.inOut",
        })
        .add(() => {
          window.dispatchEvent(new Event("hero-intro-done"));
        }, "-=0.25")
        .set(".intro-loader", {
          display: "none",
          onComplete: () => {
            document.body.style.overflow = ""; // Reactivar scroll
          },
        })
        .from(
          split.chars,
          {
            opacity: 0,
            y: 50,
            stagger: 0.05,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.6",
        )
        .fromTo(
          ".barra-progress",
          { width: "0%" },
          { width: "100%", duration: 1.5, ease: "power3.inOut" },
          "<",
        )
        .from(
          ".menu-item li",
          {
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 1,
            ease: "power2.out",
          },
          "-=1",
        )
        .add(() => {
          animateNextWord();
        }, "-=0.5");

      return () => {
        visibilityTrigger.kill();
        split.revert();
        introSplit.revert();
        if (dynamicSplit) dynamicSplit.revert();
        if (rotatorTl) rotatorTl.kill();
        document.body.style.overflow = ""; // Limpieza de seguridad
      };
    },
    { scope: container },
  );

  useGSAP(
    () => {
      // Cinematic Stacking Effect
      ScrollTrigger.create({
        trigger: container.current,
        start: "top top",
        end: "+=100%",
        pin: true,
        pinSpacing: false,
      });

      gsap.to(".hero-content", {
        scale: 0.92,
        opacity: 0.4,
        y: 50,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      });
    },
    { scope: container },
  );

  return (
    <div ref={container} className="relative h-screen w-full bg-background z-0">
      {/* Intro Loader Panels */}
      <div className="intro-loader fixed inset-0 z-[9999] pointer-events-auto flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="intro-panel w-1/5 h-dvh bg-foreground absolute top-0 will-change-transform"
              style={{ left: `${(i - 1) * 20}%` }}
            ></div>
          ))}
        </div>
        <div className="intro-logo z-10 font-heading text-4xl md:text-6xl tracking-[0.3em] font-bold text-background opacity-0">
          CARLOS DAVID
        </div>
      </div>

      <Image
        src="/projects/fondo-hero.png"
        alt="Hero"
        width={1920}
        height={1080}
        priority
        loading="eager"
        sizes="100vw"
        quality={80}
        className="absolute top-0 left-0 w-full h-full object-cover opacity-80"
      />
      <div className="hero-content relative w-full h-full flex flex-col justify-end p-6 md:p-10 text-foreground section origin-bottom">
        <div className="z-10 font-heading text-left text-[clamp(1.5rem,7vw,200px)] md:text-[clamp(3rem,10vw,200px)] leading-none flex flex-col uppercase">
          <div className="title text-[clamp(1.5rem,7vw,200px)] md:text-[clamp(3rem,10vw,200px)]">
            HOLA, SOY
          </div>
          <div className="text-primary mt-2 h-[1.1em] overflow-visible w-full">
            <span className="dynamic-word inline-block whitespace-nowrap"></span>
          </div>
        </div>
        <div className="border-b-2 w-full border-border barra-progress border-white"></div>
        <ul className="flex flex-wrap justify-between items-center list-none menu-item text-muted-foreground mt-4 text-xs md:text-sm font-mono tracking-widest uppercase text-white gap-2">
          <li className="hover:text-primary transition-colors cursor-pointer">
            Backend & Arquitectura
          </li>
          <li className="hover:text-primary transition-colors cursor-pointer">
            Full Stack & Bases de Datos
          </li>
          <li className="hover:text-primary transition-colors cursor-pointer">
            Puno, Perú
          </li>
        </ul>
      </div>
    </div>
  );
}
