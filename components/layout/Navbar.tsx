"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { usePageTransition } from "@/components/providers/TransitionProvider";

gsap.registerPlugin(useGSAP, SplitText);

export default function Navbar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { navigateWithCurtain } = usePageTransition();

  const handleTransition = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateWithCurtain(href, {
      onBeforeNavigate: () => setOpen(false),
    });
  };

  useGSAP(
    () => {
      if (!navRef.current || !brandRef.current || !menuBtnRef.current) return;

      const split = new SplitText(brandRef.current, {
        type: "chars",
      });

      const tl = gsap.timeline({ paused: true });

      tl.fromTo(
        split.chars,
        { y: -50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.045,
          duration: 0.85,
          ease: "power4.out",
        },
        0,
      ).fromTo(
        menuBtnRef.current,
        { y: -40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
        },
        0.16,
      );

      let played = false;
      const triggerOnce = () => {
        if (played) return;
        played = true;
        if (navRef.current) {
          gsap.set(navRef.current, { opacity: 1 });
        }
        tl.play(0);
      };

      let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

      if (pathname === "/") {
        window.addEventListener("hero-intro-done", triggerOnce, { once: true });
        fallbackTimer = setTimeout(triggerOnce, 3800);
      } else {
        fallbackTimer = setTimeout(triggerOnce, 100);
      }

      return () => {
        window.removeEventListener("hero-intro-done", triggerOnce);
        if (fallbackTimer) clearTimeout(fallbackTimer);
        tl.kill();
        split.revert();
      };
    },
    { scope: containerRef },
  );

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div className="" ref={containerRef}>
      <nav
        ref={navRef}
        className="nav-bar opacity-0 fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-8 py-6 bg-transparent text-foreground"
      >
        <Link
          ref={brandRef}
          href="/"
          onClick={(e) => handleTransition(e, "/")}
          className="nav-brand tracking-[0.2em] font-heading text-[clamp(30px,30px,11px)] z-[200] relative text-foreground"
        >
          CARLOSJS
        </Link>

        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="nav-menu-btn relative z-[200] bg-transparent border-none cursor-pointer group text-foreground"
        >
          <div className="relative h-6 min-w-[80px] overflow-hidden font-bold tracking-[0.2em] text-foreground">
            <span
              className={`absolute left-0 top-0 w-full transition-all duration-300 ${
                open ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
              }`}
            >
              MENU
            </span>

            <span
              className={`absolute left-0 top-0 w-full transition-all duration-300 ${
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
            >
              CLOSE
            </span>
          </div>
        </button>
      </nav>

      {/* Overlay */}
      <div
        aria-hidden={!open}
        className="fixed inset-0 z-[90] bg-pine-teal-600 overflow-y-auto transition-[clip-path] duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]"
        style={{
          clipPath: open
            ? "circle(150% at calc(100% - 3rem) 3rem)"
            : "circle(0% at calc(100% - 3rem) 3rem)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="min-h-full flex flex-col justify-end p-8 pt-32 pb-12">
          <ul className="list-none flex flex-col">
            {[
              { label: "Inicio", href: "#home" },
              { label: "Sobre mí", href: "#about" },
              { label: "Experiencia", href: "#experience" },
              { label: "Servicios", href: "#services" },
              { label: "Proceso", href: "#process" },
              { label: "Skills", href: "#skills" },
              { label: "Proyectos", href: "#projects" },
              { label: "Eventos", href: "#events" },
              { label: "Contacto", href: "#contact" },
            ].map((item, i) => (
              <li
                key={item.href}
                className="overflow-hidden border-t border-foreground/20 last:border-b"
              >
                <a
                  href={item.href}
                  onClick={(e) => handleTransition(e, item.href)}
                  className="group flex items-center justify-between py-6 font-bold text-primary-foreground no-underline hover:opacity-70 transition-opacity"
                  style={{
                    fontSize: "clamp(2rem, 6vw, 4rem)",
                    letterSpacing: "-0.02em",
                    transform: open ? "translateY(0)" : "translateY(110%)",
                    transition: `transform 0.6s cubic-bezier(0.23,1,0.32,1) ${0.1 + i * 0.07}s`,
                  }}
                >
                  {item.label}
                  <span className="text-2xl opacity-30 inline-block -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
