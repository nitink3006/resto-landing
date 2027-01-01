import { useEffect, useRef } from "react";
import { ensureScrollTrigger, gsap, ScrollTrigger } from "./registerGsap";

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureScrollTrigger();

    const cards = Array.from(section.querySelectorAll<HTMLElement>(".bento-card"));
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      gsap.set(cards, { y: 32, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 84%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.8,
            ease: "power3.out",
          }),
      });
    }, section);

    cards.forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      };
      card.addEventListener("mousemove", onMove);
      cleanups.push(() => card.removeEventListener("mousemove", onMove));
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="scroll-mt-20 bg-ivory px-5 py-24 text-ink-dark sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-gold-primary">
              Architectural Suite
            </span>
            <h2 className="section-h2 mt-3 font-serif text-ink-dark">
              Every module your floor and kitchen{" "}
              <span className="italic text-gold-primary">actually rely on.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-dark-muted sm:text-base">
            Built as one cohesive operating system — zero fragile third-party sync glue, zero
            duplicated catalogs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <article className="bento-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs text-gold-primary">
                  01 · CATALOG &amp; STOCK
                </span>
                <span className="rounded-md border border-ink-dark/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  Low-Stock Alerts
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-xl font-medium text-ink-dark">
                Menu, Combos &amp; Recipe Inventory
              </h3>
              <p className="text-sm leading-relaxed text-ink-dark-muted">
                Full catalog manager with branch-level price/availability overrides, Cloudinary
                imagery, raw-ingredient inventory, restocking, waste logs &amp; recipe-to-dish
                linking.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-ink-dark/8 pt-4 font-mono text-xs text-ink-dark-muted tabular-nums">
              <span>Truffle Burrata · Stock</span>
              <span className="font-medium text-brand-action">24 portions left</span>
            </div>
          </article>

          <article className="bento-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs text-gold-primary">02 · DINING ROOM</span>
                <span className="rounded-md border border-ink-dark/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  Live Floor
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-xl font-medium text-ink-dark">
                Floor &amp; Table Management
              </h3>
              <p className="text-sm leading-relaxed text-ink-dark-muted">
                Live occupancy states (
                <span className="text-ink-dark">Available, Occupied, Reserved, Needs Cleaning</span>
                ), active bill preview per table, waiter assignments, and Wi-Fi safe per-table QR
                rate limiting.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-ink-dark/8 pt-4 font-mono text-[11px]">
              <span className="rounded bg-emerald-deep/10 px-2 py-0.5 text-emerald-deep">
                T-04 Occupied
              </span>
              <span className="rounded bg-gold-primary/15 px-2 py-0.5 text-ink-dark">
                T-07 Reserved
              </span>
              <span className="rounded border border-ink-dark/10 bg-ivory px-2 py-0.5 text-ink-dark-muted">
                T-09 Cleaning
              </span>
            </div>
          </article>

          <article className="bento-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs text-gold-primary">03 · COUNTER POS</span>
                <span className="rounded-md border border-ink-dark/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  80mm Thermal
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-xl font-medium text-ink-dark">
                POS Direct Billing &amp; GST
              </h3>
              <p className="text-sm leading-relaxed text-ink-dark-muted">
                Fast walk-in and counter{" "}
                <span className="font-mono text-xs text-ink-dark">ManualInvoice</span>, automatic
                CGST + SGST split, service charge, loyalty redemption, 80mm thermal print, and
                WhatsApp share.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-ink-dark/8 pt-4 font-mono text-xs tabular-nums">
              <span className="text-ink-dark-muted">CGST 2.5% + SGST 2.5%</span>
              <span className="font-medium text-ink-dark">Auto-Calculated</span>
            </div>
          </article>

          <article className="bento-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs text-gold-primary">04 · RETENTION CRM</span>
                <span className="rounded-md border border-ink-dark/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  RFM Segments
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-xl font-medium text-ink-dark">
                Guest CRM, Loyalty &amp; Marketing
              </h3>
              <p className="text-sm leading-relaxed text-ink-dark-muted">
                Automatic visit &amp; spend tracking, configurable{" "}
                <span className="text-ink-dark">Bronze / Silver / Gold / Platinum</span> tiers,
                birthday perks, and API-ready SMS &amp; WhatsApp provider campaign integration.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-ink-dark/8 pt-4 font-mono text-[11px] text-ink-dark-muted">
              <span className="h-2 w-2 rounded-full bg-gold-primary" />
              <span>Configurable SMS &amp; WhatsApp API Hub</span>
            </div>
          </article>

          <article className="bento-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs text-gold-primary">05 · INTELLIGENCE</span>
                <span className="rounded-md border border-ink-dark/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  CSV Export
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-xl font-medium text-ink-dark">
                Analytics &amp; Expense Ledger
              </h3>
              <p className="text-sm leading-relaxed text-ink-dark-muted">
                Live dashboard with Gross Revenue, Today&apos;s Expenses, Net Profit, 7d/30d/custom
                Peak-Hour charts, Top Selling Dishes, channel breakdowns, and Daily Expense Ledger.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-ink-dark/8 pt-4 font-mono text-xs tabular-nums">
              <span className="text-ink-dark-muted">Daily P&amp;L Visibility</span>
              <span className="font-medium text-brand-action">Real-time</span>
            </div>
          </article>

          <article className="bento-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs text-gold-primary">06 · ENTERPRISE HQ</span>
                <span className="rounded-md border border-ink-dark/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  White-Label
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-xl font-medium text-ink-dark">
                Multi-Branch HQ &amp; White-Label
              </h3>
              <p className="text-sm leading-relaxed text-ink-dark-muted">
                Instant HQ ↔ Branch switcher, branch manager credentials, custom logo, accent color
                &amp; typography across admin and guest QR menus, plus HD branded QR generator.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-ink-dark/8 pt-4 font-mono text-xs text-ink-dark-muted">
              <span>Indiranagar · Bandra · Khan Market</span>
              <span className="font-medium text-gold-primary">1 HQ</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
