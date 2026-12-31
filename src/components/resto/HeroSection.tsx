import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HeroDustCanvas } from "./HeroDustCanvas";
import { AUTH_URL } from "./links";

interface HeroTable {
  id: string;
  status: string;
  color: string;
  dot: string;
  guests: string;
  waiter: string;
  ord: string;
  bill: string;
  stage: string;
}

const HERO_TABLES: readonly HeroTable[] = [
  {
    id: "T-01",
    status: "Occupied",
    color: "border-gold-primary/40 bg-emerald-deep",
    dot: "bg-gold-bright",
    guests: "2 Guests",
    waiter: "Rohan",
    ord: "ORD-4025",
    bill: "₹890",
    stage: "Served",
  },
  {
    id: "T-02",
    status: "Reserved",
    color: "border-gold-primary/25 bg-emerald-midnight/80",
    dot: "bg-amber-400",
    guests: "6 Guests",
    waiter: "Meera",
    ord: "7:30 PM",
    bill: "₹0",
    stage: "VIP Booking",
  },
  {
    id: "T-03",
    status: "Available",
    color: "border-emerald-500/25 bg-emerald-midnight/60",
    dot: "bg-emerald-400",
    guests: "4 Seats",
    waiter: "Unassigned",
    ord: "Ready",
    bill: "₹0",
    stage: "Open Table",
  },
  {
    id: "T-04",
    status: "Occupied",
    color: "border-gold-primary/40 bg-emerald-deep",
    dot: "bg-gold-bright",
    guests: "3 Guests",
    waiter: "Kabir",
    ord: "ORD-4026",
    bill: "₹2,140",
    stage: "Bill Requested",
  },
  {
    id: "T-05",
    status: "Needs Cleaning",
    color: "border-ink-light-muted/25 bg-emerald-midnight/50",
    dot: "bg-ink-light-muted",
    guests: "2 Seats",
    waiter: "Busser",
    ord: "Closed",
    bill: "₹1,450",
    stage: "Turnaround",
  },
  {
    id: "T-06",
    status: "Occupied",
    color: "border-gold-bright bg-brand-action/35",
    dot: "bg-gold-bright",
    guests: "4 Guests",
    waiter: "Kabir",
    ord: "ORD-4029",
    bill: "₹1,208",
    stage: "Kitchen Preparing",
  },
];

const DEFAULT_TABLE = HERO_TABLES[5]!;

function formatTimer(totalSeconds: number) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const stage3DRef = useRef<HTMLDivElement | null>(null);
  const [selectedTableId, setSelectedTableId] = useState("T-06");
  const [kdsSeconds, setKdsSeconds] = useState(252);

  const selectedTable = HERO_TABLES.find((t) => t.id === selectedTableId) ?? DEFAULT_TABLE;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setKdsSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(".hero-line, .hero-stagger", { opacity: 1, y: 0, yPercent: 0 });
        gsap.set(".hero-hairline", { scaleX: 1 });
        return;
      }

      const heroTl = gsap.timeline({ delay: 0.08 });
      heroTl
        .from(".hero-line", {
          yPercent: 105,
          opacity: 0,
          duration: 0.95,
          stagger: 0.09,
          ease: "expo.out",
        })
        .to(".hero-hairline", { scaleX: 1, duration: 0.8, ease: "expo.out" }, "-=0.55")
        .fromTo(
          ".hero-stagger",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power3.out" },
          "-=0.5",
        );
    }, section);

    const wrapper = stageWrapperRef.current;
    const stage3D = stage3DRef.current;
    let cleanupTilt: (() => void) | undefined;

    if (!prefersReducedMotion && window.innerWidth >= 1024 && wrapper && stage3D) {
      const rotXTo = gsap.quickTo(stage3D, "rotationX", { duration: 0.65, ease: "power3.out" });
      const rotYTo = gsap.quickTo(stage3D, "rotationY", { duration: 0.65, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const rect = wrapper.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        rotYTo(nx * 7.5);
        rotXTo(-ny * 5.5);
      };

      const onLeave = () => {
        rotXTo(0);
        rotYTo(0);
      };

      wrapper.addEventListener("mousemove", onMove);
      wrapper.addEventListener("mouseleave", onLeave);
      cleanupTilt = () => {
        wrapper.removeEventListener("mousemove", onMove);
        wrapper.removeEventListener("mouseleave", onLeave);
      };
    }

    return () => {
      cleanupTilt?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-emerald-deep px-5 pt-24 pb-16 sm:px-8 lg:px-12"
    >
      {/* Subtle Architectural Radial Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 74% 46%, rgba(200, 155, 60, 0.11) 0%, rgba(12, 35, 26, 0) 58%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start lg:col-span-5">
          <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold-primary/20 bg-emerald-midnight/80 px-3 py-1.5 opacity-0">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-bright">
              Cloud Restaurant Operating System
            </span>
          </div>

          <h1 className="hero-h1 font-serif font-medium text-ink-light">
            <span className="block overflow-hidden">
              <span className="hero-line block">Run every table,</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block">kitchen ticket, and outlet —</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block italic text-gold-bright">without the friction.</span>
            </span>
          </h1>

          <div className="hero-hairline my-6 h-[1px] w-28 origin-left scale-x-0 bg-gradient-to-r from-gold-bright to-gold-primary/20" />

          <p className="hero-stagger max-w-lg text-base leading-relaxed text-ink-light-muted opacity-0 sm:text-[17px]">
            Unified QR dining, live Socket.IO kitchen display, GST-ready POS, and multi-branch
            financial control built for high-volume hospitality.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4 opacity-0">
            <a
              href={AUTH_URL}
              rel="noopener noreferrer"
              className="magnetic-btn inline-flex items-center gap-2.5 rounded-lg border border-gold-primary/30 bg-brand-action px-6 py-3.5 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover"
            >
              <span>Get Started</span>
              <svg
                className="h-4 w-4 text-gold-bright"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
            <a
              href="#workflow"
              className="magnetic-btn inline-flex items-center gap-2.5 rounded-lg border border-gold-primary/20 bg-emerald-midnight/70 px-6 py-3.5 text-sm font-medium text-ink-light transition-colors hover:border-gold-primary/45 hover:bg-emerald-midnight"
            >
              <span>Explore Live Flow</span>
              <svg
                className="h-4 w-4 text-ink-light-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
                />
              </svg>
            </a>
          </div>

          <div className="hero-stagger mt-10 w-full border-t border-gold-primary/15 pt-6 opacity-0">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] tracking-wide text-ink-light-muted sm:text-xs">
              <span className="text-ink-light/90">GST Ready</span>
              <span className="text-gold-primary/50">·</span>
              <span className="text-ink-light/90">Razorpay Verified</span>
              <span className="text-gold-primary/50">·</span>
              <span className="text-ink-light/90">Real-time Socket.IO</span>
              <span className="text-gold-primary/50">·</span>
              <span className="text-ink-light/90">Multi-Branch</span>
            </p>
          </div>
        </div>

        {/* Right Column: Atmospheric WebGL Gold Dust + Interactive CSS 3D Spatial Command Stage */}
        <div className="relative lg:col-span-7">
          <div
            ref={stageWrapperRef}
            id="hero-spatial-wrapper"
            className="hero-stage-perspective relative flex min-h-[480px] w-full items-center justify-center py-6 sm:min-h-[540px] sm:py-10"
          >
            <HeroDustCanvas />

            <div
              ref={stage3DRef}
              id="hero-stage-3d"
              className="hero-stage-3d relative mx-auto w-full max-w-[560px]"
            >
              {/* Subtle SVG Hairline Connector Lines */}
              <svg
                className="pointer-events-none absolute -inset-6 z-0 hidden h-[calc(100%+48px)] w-[calc(100%+48px)] opacity-45 sm:block"
                viewBox="0 0 600 460"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M90 340 C 140 310, 170 270, 210 240"
                  stroke="url(#goldLine)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <path
                  d="M475 85 C 430 115, 390 140, 360 165"
                  stroke="url(#goldLine)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <path
                  d="M465 365 C 415 340, 385 310, 355 280"
                  stroke="url(#goldLine)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <defs>
                  <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E5C168" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#C89B3C" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Base Architectural Panel: Live Floor & Order Command Deck */}
              <div className="depth-base luxury-glass-card relative rounded-2xl p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-gold-primary/15 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-light">
                      Floor Command · Atelier Bistro
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                    <span className="text-ink-light-muted">TODAY</span>
                    <span className="font-medium text-gold-bright">₹1,84,620</span>
                  </div>
                </div>

                {/* Interactive Clickable Tables Grid (T-01 to T-06) */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {HERO_TABLES.map((table) => {
                    const isSelected = table.id === selectedTableId;
                    return (
                      <button
                        key={table.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTableId(table.id)}
                        className={`rounded-xl border p-2.5 text-left transition-all sm:p-3 ${table.color} ${
                          isSelected
                            ? "shadow-lg ring-1 ring-gold-bright"
                            : "hover:border-gold-primary/50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-ink-light">
                            {table.id}
                          </span>
                          <span className={`h-1.5 w-1.5 rounded-full ${table.dot}`} />
                        </div>
                        <p className="mt-1 truncate font-mono text-[10px] text-ink-light-muted">
                          {table.status}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-gold-bright tabular-nums">
                          {table.bill}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Live Selected Table Bill Preview Bar */}
                <div
                  aria-live="polite"
                  className="mt-4 flex items-center justify-between gap-3 border-t border-gold-primary/15 pt-3.5 text-xs"
                >
                  <div>
                    <span className="font-mono text-gold-bright">
                      {selectedTable.id} · {selectedTable.status.toUpperCase()}
                    </span>
                    <p className="mt-0.5 text-[11px] text-ink-light-muted">
                      {selectedTable.guests} · Waiter: {selectedTable.waiter} · {selectedTable.ord}
                    </p>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <span className="text-sm font-medium text-ink-light">{selectedTable.bill}</span>
                    <p className="text-[10px] text-gold-bright/80">{selectedTable.stage}</p>
                  </div>
                </div>
              </div>

              {/* Floating Depth Card 1: Tactile Guest QR Mobile Card */}
              <div className="depth-qr luxury-glass-card absolute -bottom-12 -left-6 z-20 hidden w-[258px] items-center gap-3.5 rounded-xl p-3.5 sm:flex">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-gold-primary/40 bg-ivory p-1.5">
                  <svg
                    viewBox="0 0 36 36"
                    className="h-full w-full text-emerald-deep"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="10" height="10" rx="1.5" />
                    <rect x="4.5" y="4.5" width="5" height="5" fill="#F6F6F2" />
                    <rect x="6" y="6" width="2" height="2" />
                    <rect x="24" y="2" width="10" height="10" rx="1.5" />
                    <rect x="26.5" y="4.5" width="5" height="5" fill="#F6F6F2" />
                    <rect x="28" y="6" width="2" height="2" />
                    <rect x="2" y="24" width="10" height="10" rx="1.5" />
                    <rect x="4.5" y="26.5" width="5" height="5" fill="#F6F6F2" />
                    <rect x="6" y="28" width="2" height="2" />
                    <rect x="15" y="4" width="3" height="3" />
                    <rect x="19" y="8" width="3" height="3" />
                    <rect x="15" y="15" width="6" height="6" rx="1" fill="#C89B3C" />
                    <rect x="24" y="16" width="4" height="3" />
                    <rect x="16" y="24" width="4" height="4" />
                    <rect x="23" y="24" width="5" height="3" />
                    <rect x="29" y="29" width="5" height="5" />
                  </svg>
                  <div className="qr-scan-line absolute top-1 right-0 left-0 h-[2px] bg-gold-bright shadow-[0_0_8px_#E5C168]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] text-gold-bright">
                    /menu/atelier-bistro · T-06
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-ink-light">
                    Truffle Naan + Dal Makhani
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-light-muted tabular-nums">
                    Cart · <span className="text-ink-light">₹1,208</span>
                  </p>
                </div>
              </div>

              {/* Floating Depth Card 2: Live Kitchen KDS Ticket */}
              <div className="depth-kds luxury-glass-card absolute -top-11 -right-5 z-20 hidden w-[235px] rounded-xl p-3.5 sm:block">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                  <span className="font-semibold text-gold-bright">KDS · ORD-4029</span>
                  <span className="rounded bg-gold-primary/20 px-1.5 py-0.5 text-gold-bright tabular-nums">
                    {formatTimer(kdsSeconds)}
                  </span>
                </div>
                <div className="space-y-1 text-[11px] text-ink-light">
                  <div className="flex items-center justify-between">
                    <span className="text-ink-light-muted line-through">
                      ✓ 2x Truffle Butter Naan
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• 1x Dal Makhani (24h)</span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-gold-primary/15 pt-2 font-mono text-[10px] text-ink-light-muted">
                  <span>Chef Arjun</span>
                  <span className="text-gold-bright">Preparing</span>
                </div>
              </div>

              {/* Floating Depth Card 3: Instant Razorpay UPI Toast */}
              <div className="depth-pay luxury-glass-card absolute right-2 -bottom-10 z-20 hidden items-center gap-3 rounded-xl px-3.5 py-2.5 sm:flex">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-bright/60 bg-brand-action text-xs text-gold-bright">
                  ✓
                </span>
                <div>
                  <p className="font-mono text-[11px] font-medium text-ink-light tabular-nums">
                    ₹1,208 Paid · Razorpay UPI
                  </p>
                  <p className="font-mono text-[10px] text-ink-light-muted">
                    CGST + SGST Reconciled
                  </p>
                </div>
              </div>

              {/* Mobile Compact Layer Strip (replaces floating 3D cards on <640px screens) */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:hidden">
                <div className="luxury-glass-card flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] text-gold-bright">
                      QR · /menu/atelier-bistro · T-06
                    </p>
                    <p className="truncate text-xs text-ink-light">Truffle Naan + Dal Makhani</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-ink-light tabular-nums">
                    ₹1,208
                  </span>
                </div>
                <div className="luxury-glass-card flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5">
                  <div>
                    <p className="font-mono text-[10px] text-gold-bright">KDS · ORD-4029</p>
                    <p className="text-xs text-ink-light">Chef Arjun · Preparing</p>
                  </div>
                  <span className="rounded bg-gold-primary/20 px-2 py-0.5 font-mono text-[11px] text-gold-bright tabular-nums">
                    {formatTimer(kdsSeconds)}
                  </span>
                </div>
                <div className="luxury-glass-card flex items-center gap-3 rounded-xl px-3.5 py-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-bright/60 bg-brand-action text-xs text-gold-bright">
                    ✓
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-ink-light tabular-nums">
                      ₹1,208 Paid · Razorpay UPI
                    </p>
                    <p className="font-mono text-[10px] text-ink-light-muted">
                      CGST + SGST Reconciled
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
