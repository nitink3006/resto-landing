import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ensureScrollTrigger, gsap, ScrollTrigger } from "@/components/resto/registerGsap";
import Lenis from "lenis";

import { Navbar } from "@/components/resto/Navbar";
import { HeroSection } from "@/components/resto/HeroSection";
import { WorkflowSection } from "@/components/resto/WorkflowSection";
import { FeaturesSection } from "@/components/resto/FeaturesSection";
import { RolesSection } from "@/components/resto/RolesSection";
import { FinanceSection } from "@/components/resto/FinanceSection";
import { PricingSection } from "@/components/resto/PricingSection";
import { FaqSection } from "@/components/resto/FaqSection";
import { SecuritySection } from "@/components/resto/SecuritySection";
import { ContactDemoSection } from "@/components/resto/ContactDemoSection";
import { FinalCtaAndFooter } from "@/components/resto/FinalCtaAndFooter";
import { FloatingActions } from "@/components/resto/FloatingActions";
import { NAV_LINKS } from "@/components/resto/links";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RestoOS — Cloud Restaurant Operating System" },
      {
        name: "description",
        content:
          "Run every table, kitchen ticket, and outlet — without the friction. The luxury hospitality operating system for modern restaurants.",
      },
      { property: "og:title", content: "RestoOS — Cloud Restaurant Operating System" },
      {
        property: "og:description",
        content:
          "Run every table, kitchen ticket, and outlet — without the friction. The luxury hospitality operating system for modern restaurants.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.jpg" },
      { name: "twitter:title", content: "RestoOS — Cloud Restaurant Operating System" },
      {
        name: "twitter:description",
        content:
          "Run every table, kitchen ticket, and outlet — without the friction. The luxury hospitality operating system for modern restaurants.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const handleScrollToY = useCallback((targetY: number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.85 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureScrollTrigger();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // 1. Lenis smooth scroll synced with GSAP ticker + delegated anchor handling
    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      const onLenisScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onLenisScroll);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      const onDocumentClick = (e: MouseEvent) => {
        const target = e.target;
        if (!(target instanceof Element)) return;
        const anchor = target.closest('a[href^="#"]');
        if (!(anchor instanceof HTMLAnchorElement)) return;
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId.length <= 1) return;
        const el = document.querySelector(targetId);
        if (el instanceof HTMLElement) {
          e.preventDefault();
          lenis.scrollTo(el, { offset: targetId === "#hero" ? 0 : -72 });
        }
      };
      document.addEventListener("click", onDocumentClick);

      cleanups.push(() => {
        document.removeEventListener("click", onDocumentClick);
        gsap.ticker.remove(onTick);
        lenis.off("scroll", onLenisScroll);
        lenis.destroy();
        lenisRef.current = null;
      });
    }

    // 2. Scroll-morphing navbar state
    const navTrigger = ScrollTrigger.create({
      start: "top+=80 top",
      onEnter: () => setNavScrolled(true),
      onLeaveBack: () => setNavScrolled(false),
    });
    cleanups.push(() => navTrigger.kill());

    // 3. Active section scroll spy for navbar highlight
    const heroEl = document.getElementById("hero");
    const observedSections = [
      ...(heroEl ? [heroEl] : []),
      ...NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
        (el): el is HTMLElement => el !== null,
      ),
    ];
    if (observedSections.length > 0 && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const top = visible[0];
          if (top?.target.id) {
            setActiveSection(top.target.id === "hero" ? "" : top.target.id);
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
      );
      observedSections.forEach((sec) => observer.observe(sec));
      cleanups.push(() => observer.disconnect());
    }

    // 4. Magnetic button hover on desktop
    if (!prefersReducedMotion && window.innerWidth >= 1024 && rootRef.current) {
      const buttons = Array.from(rootRef.current.querySelectorAll<HTMLElement>(".magnetic-btn"));
      buttons.forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          xTo(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 6);
          yTo(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * 6);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    // Refresh ScrollTrigger once custom fonts settle
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-emerald-deep text-ink-light">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:border focus:border-gold-bright focus:bg-emerald-midnight focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-gold-bright"
      >
        Skip to main content
      </a>
      <Navbar scrolled={navScrolled} activeSection={activeSection} />
      <main id="main-content">
        <HeroSection />
        <WorkflowSection onScrollToY={handleScrollToY} />
        <FeaturesSection />
        <RolesSection />
        <FinanceSection />
        <PricingSection />
        <FaqSection />
        <SecuritySection />
        <ContactDemoSection />
        <FinalCtaAndFooter />
      </main>
      <FloatingActions />
    </div>
  );
}
