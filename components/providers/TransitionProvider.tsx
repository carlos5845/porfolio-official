"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type TransitionPhase = "idle" | "entering" | "covered" | "revealing";

interface NavigateOptions {
  onBeforeNavigate?: () => void;
}

interface TransitionContextValue {
  phase: TransitionPhase;
  navigateWithCurtain: (href: string, options?: NavigateOptions) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<TransitionPhase>("idle");

  const isTransitioningRef = useRef(false);
  const pendingPathRef = useRef<string | null>(null);
  const pendingHashRef = useRef<string | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelContainerRef = useRef<HTMLDivElement>(null);

  const revealCurtain = useCallback(() => {
    const container = panelContainerRef.current;
    if (!container) {
      isTransitioningRef.current = false;
      setPhase("idle");
      return;
    }

    const panels = container.querySelectorAll(".transition-panel");
    setPhase("revealing");

    gsap.to(panels, {
      yPercent: -200,
      duration: 0.65,
      stagger: 0.045,
      ease: "power4.inOut",
      onComplete: () => {
        gsap.set(panels, { yPercent: 0 });
        gsap.set(container, { pointerEvents: "none" });
        isTransitioningRef.current = false;
        setPhase("idle");
        ScrollTrigger.refresh();
      },
    });
  }, []);

  const scrollToHashOrTop = useCallback((hash: string | null) => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";

    // Reset inmediato al tope si no hay hash (evita que Next.js mantenga scrollY anterior en páginas con hero sticky)
    if (!hash) {
      window.scrollTo(0, 0);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (hash) {
          const section = document.querySelector<HTMLElement>(hash);
          if (section) {
            const targetTop =
              hash === "#home"
                ? 0
                : section.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: targetTop, behavior: "auto" });
            window.history.replaceState(null, "", hash);
            ScrollTrigger.refresh();
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "auto" });
        ScrollTrigger.refresh();
      });
    });
  }, []);

  // When pathname updates after a cross-route curtain navigation, reveal the curtain
  useEffect(() => {
    if (!pendingPathRef.current) return;

    if (pathname === pendingPathRef.current) {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }

      const targetHash = pendingHashRef.current;
      pendingPathRef.current = null;
      pendingHashRef.current = null;

      scrollToHashOrTop(targetHash);

      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
      revealTimerRef.current = setTimeout(() => {
        revealTimerRef.current = null;
        revealCurtain();
      }, 100);
    }
  }, [pathname, revealCurtain, scrollToHashOrTop]);

  const navigateWithCurtain = useCallback(
    (href: string, options?: NavigateOptions) => {
      if (isTransitioningRef.current) return;

      const container = panelContainerRef.current;
      if (!container) {
        options?.onBeforeNavigate?.();
        router.push(href);
        return;
      }

      isTransitioningRef.current = true;
      setPhase("entering");

      const panels = container.querySelectorAll(".transition-panel");
      gsap.killTweensOf(panels);
      gsap.set(panels, { yPercent: 0 });
      gsap.set(container, { pointerEvents: "auto" });

      gsap.to(panels, {
        yPercent: -100,
        duration: 0.65,
        stagger: 0.045,
        ease: "power4.inOut",
        onComplete: () => {
          setPhase("covered");
          document.body.style.overflow = "";
          document.documentElement.style.overflow = "";
          options?.onBeforeNavigate?.();

          // 1. Same-page hash link (#about, #projects, etc.)
          if (href.startsWith("#")) {
            const section = document.querySelector<HTMLElement>(href);
            if (section) {
              scrollToHashOrTop(href);
              setTimeout(() => {
                revealCurtain();
              }, 110);
              return;
            }
            // If hash doesn't exist on current route (e.g. /proyectos/statcont), go to /#hash
            pendingPathRef.current = "/";
            pendingHashRef.current = href;
            router.push(`/${href}`, { scroll: false });
          } else {
            // 2. Route navigation (/proyectos/..., /#projects, /nosotros, /)
            const [rawPath, rawHash] = href.split("#");
            const targetPath = rawPath || "/";
            const targetHash = rawHash ? `#${rawHash}` : null;

            if (targetPath === pathname) {
              scrollToHashOrTop(targetHash);
              if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
              revealTimerRef.current = setTimeout(() => {
                revealTimerRef.current = null;
                revealCurtain();
              }, 110);
              return;
            }

            pendingPathRef.current = targetPath;
            pendingHashRef.current = targetHash;
            router.push(href, { scroll: false });
          }

          // Safety fallback in case navigation is very slow or cancelled
          if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = setTimeout(() => {
            if (pendingPathRef.current) {
              pendingPathRef.current = null;
              pendingHashRef.current = null;
              revealCurtain();
            }
          }, 1800);
        },
      });
    },
    [pathname, revealCurtain, router, scrollToHashOrTop],
  );

  return (
    <TransitionContext.Provider value={{ phase, navigateWithCurtain }}>
      {children}

      {/* Global 5-panel Curtain Overlay */}
      <div
        ref={panelContainerRef}
        aria-hidden="true"
        className="transition-panel-container fixed inset-0 z-[9999] pointer-events-none flex"
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="transition-panel w-1/5 h-dvh bg-foreground absolute top-full will-change-transform"
            style={{ left: `${(i - 1) * 20}%` }}
          />
        ))}
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition must be used within TransitionProvider");
  }
  return ctx;
}
