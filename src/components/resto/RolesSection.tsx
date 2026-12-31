import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";

type RoleKey = "owner" | "manager" | "kitchen" | "waiter" | "guest";

interface RoleSpec {
  key: RoleKey;
  label: string;
  path: string;
  badge: string;
  title: string;
  benefits: readonly string[];
  mockup: ReactNode;
}

const ROLE_LIST: readonly RoleSpec[] = [
  {
    key: "owner",
    label: "Owner",
    path: "resto.os / hq-owner / overview",
    badge: "Multi-Branch Command",
    title: "Complete visibility across every outlet and rupee.",
    benefits: [
      "Instant HQ ↔ Branch switching with live consolidated P&L and expense ledgers.",
      "Global Ctrl+K / ⌘K Command Palette for jumping to any table, bill, or report.",
      "Light & Deep Forest Dark modes with branded confirmation modals.",
    ],
    mockup: (
      <>
        <div className="mb-4 flex items-center justify-between border-b border-gold-primary/15 pb-3">
          <span className="font-mono text-xs text-gold-bright">HQ OUTLET COMPARISON</span>
          <span className="font-mono text-xs text-ink-light-muted">LIVE TODAY</span>
        </div>
        <div className="space-y-3 font-mono text-xs tabular-nums">
          <div className="flex justify-between rounded-lg border border-gold-primary/15 bg-emerald-deep p-3">
            <span>Indiranagar Flagship</span>
            <span className="text-gold-bright">₹1,84,620</span>
          </div>
          <div className="flex justify-between rounded-lg border border-gold-primary/15 bg-emerald-deep p-3">
            <span>Bandra West Bistro</span>
            <span className="text-gold-bright">₹1,42,910</span>
          </div>
          <div className="flex justify-between rounded-lg border border-gold-primary/15 bg-emerald-deep p-3">
            <span>Khan Market Lounge</span>
            <span className="text-gold-bright">₹1,18,340</span>
          </div>
        </div>
      </>
    ),
  },
  {
    key: "manager",
    label: "Manager",
    path: "resto.os / manager / floor-kitchen",
    badge: "Floor & Shift Control",
    title: "Keep dining room turnarounds and kitchen load balanced.",
    benefits: [
      "Live table occupancy map with active bill previews and waiter assignments.",
      "Manager Kitchen Board with chef workload monitoring and 1-click reassignment.",
      "Day-End Z-Report tender reconciliation with Cashier & Manager sign-off.",
    ],
    mockup: (
      <>
        <div className="mb-4 flex items-center justify-between border-b border-gold-primary/15 pb-3">
          <span className="font-mono text-xs text-gold-bright">ACTIVE SHIFT TELEMETRY</span>
          <span className="font-mono text-xs text-emerald-400">14 / 16 TABLES OCCUPIED</span>
        </div>
        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-gold-primary/15 bg-emerald-deep p-3">
            <p className="text-ink-light-muted">Avg Prep Time</p>
            <p className="mt-1 text-lg text-ink-light">11m 20s</p>
          </div>
          <div className="rounded-lg border border-gold-primary/15 bg-emerald-deep p-3">
            <p className="text-ink-light-muted">Low Stock Alerts</p>
            <p className="mt-1 text-lg text-gold-bright">2 Items</p>
          </div>
        </div>
      </>
    ),
  },
  {
    key: "kitchen",
    label: "Kitchen",
    path: "resto.os / kitchen / kds-board",
    badge: "Zero-Paper KDS",
    title: "Every ticket synced in real time via Socket.IO.",
    benefits: [
      "Drag-and-drop Kanban columns: New → Preparing → Ready → Served.",
      "Item-level Done checkoffs with urgency prep timers and audio chimes.",
      "Deduped notifications so chefs never miss a rush-hour modification.",
    ],
    mockup: (
      <>
        <div className="mb-4 flex items-center justify-between border-b border-gold-primary/15 pb-3">
          <span className="font-mono text-xs text-gold-bright">TANDOOR STATION · LIVE</span>
          <span className="font-mono text-xs text-gold-bright">3 TICKETS ACTIVE</span>
        </div>
        <div className="space-y-1.5 rounded-lg border border-gold-primary/30 bg-emerald-deep p-3.5 font-mono text-xs">
          <div className="flex justify-between text-gold-bright">
            <span>ORD-4029 · Table 06</span>
            <span>04:12</span>
          </div>
          <p className="text-ink-light-muted line-through">✓ 2x Truffle Butter Naan</p>
          <p className="text-ink-light">• 1x Dal Makhani (Extra Butter)</p>
        </div>
      </>
    ),
  },
  {
    key: "waiter",
    label: "Waiter",
    path: "resto.os / waiter / my-tables",
    badge: "Tableside Speed",
    title: "Instant order firing, split bills, and WhatsApp receipts.",
    benefits: [
      "Real-time alerts the moment a table’s dishes move to Ready on KDS.",
      "Fast split-billing by seat or item with UPI, Card, and Cash tenders.",
      "1-click WhatsApp digital bill sharing and quick table turnaround.",
    ],
    mockup: (
      <>
        <div className="mb-4 flex items-center justify-between border-b border-gold-primary/15 pb-3">
          <span className="font-mono text-xs text-gold-bright">ASSIGNED TABLES · KABIR</span>
          <span className="font-mono text-xs text-emerald-400">1 READY FOR PICKUP</span>
        </div>
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex justify-between rounded-lg border border-gold-primary/35 bg-brand-action/35 p-3">
            <span>Table 04 · 2x Paneer Tikka</span>
            <span className="text-gold-bright">PICK UP NOW</span>
          </div>
          <div className="flex justify-between rounded-lg border border-gold-primary/15 bg-emerald-deep p-3">
            <span>Table 06 · ₹1,208</span>
            <span className="text-ink-light-muted">Preparing</span>
          </div>
        </div>
      </>
    ),
  },
  {
    key: "guest",
    label: "Guest QR",
    path: "atelier.resto.os / menu / table-06",
    badge: "White-Label Guest QR",
    title: "Frictionless browsing, ordering, and paying from the table.",
    benefits: [
      "Zero app download: table auto-detect, Veg/Non-Veg toggles & dish customizations.",
      'Smart "Goes well with" pairings, combos, promo coupons & loyalty redemption.',
      "Live order tracker (Placed → Cooking → Ready → Served) & digital receipt.",
    ],
    mockup: (
      <>
        <div className="mb-4 flex items-center justify-between border-b border-gold-primary/15 pb-3">
          <span className="font-mono text-xs text-gold-bright">GUEST ORDER TRACKER</span>
          <span className="font-mono text-xs text-ink-light">TABLE 06</span>
        </div>
        <div className="space-y-2 rounded-lg border border-gold-primary/20 bg-emerald-deep p-3.5 text-xs">
          <p className="font-serif text-base text-ink-light">Your order is being prepared</p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-midnight">
            <div className="h-full w-2/3 bg-gold-bright" />
          </div>
          <p className="font-mono text-[11px] text-ink-light-muted">
            Estimated arrival at table: 8 mins
          </p>
        </div>
      </>
    ),
  },
];

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function RolesSection() {
  const [activeRole, setActiveRole] = useState<RoleKey>("owner");
  const pillRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Partial<Record<RoleKey, HTMLButtonElement | null>>>({});
  const hasAnimatedOnceRef = useRef(false);

  const currentRole = ROLE_LIST.find((r) => r.key === activeRole) ?? ROLE_LIST[0]!;

  useIsomorphicLayoutEffect(() => {
    const movePill = (animate: boolean) => {
      const pill = pillRef.current;
      const tab = tabRefs.current[activeRole];
      if (!pill || !tab) return;

      const props = {
        x: tab.offsetLeft,
        y: tab.offsetTop,
        width: tab.offsetWidth,
        height: tab.offsetHeight,
      };

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (animate && !prefersReducedMotion) {
        gsap.to(pill, { ...props, duration: 0.38, ease: "power3.out" });
      } else {
        gsap.set(pill, props);
      }
    };

    movePill(hasAnimatedOnceRef.current);

    if (hasAnimatedOnceRef.current && previewRef.current) {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReducedMotion) {
        gsap.fromTo(
          previewRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38, ease: "power2.out" },
        );
      }
    }
    hasAnimatedOnceRef.current = true;

    const onResize = () => movePill(false);
    window.addEventListener("resize", onResize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => movePill(false));
    }

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [activeRole]);

  return (
    <section
      id="roles"
      className="scroll-mt-20 border-t border-ink-dark/8 bg-ivory px-5 pt-24 pb-24 text-ink-dark sm:px-8 sm:pb-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-gold-primary">
            5 Dedicated Workspaces
          </span>
          <h2 className="section-h2 mt-3 font-serif text-ink-dark">
            Tailored precision for{" "}
            <span className="italic text-gold-primary">every role on shift.</span>
          </h2>
        </div>

        <div className="mb-10 flex justify-center">
          <div
            id="role-tabs-container"
            role="tablist"
            aria-label="RestoOS workspaces"
            className="relative inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-ink-dark/10 bg-white p-1.5 shadow-sm"
          >
            <div
              ref={pillRef}
              id="role-pill-indicator"
              className="pointer-events-none absolute top-0 left-0 z-0 rounded-lg bg-emerald-deep"
            />

            {ROLE_LIST.map((role, index) => {
              const isSelected = role.key === activeRole;
              return (
                <button
                  key={role.key}
                  id={`role-tab-${role.key}`}
                  ref={(el) => {
                    tabRefs.current[role.key] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="role-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveRole(role.key)}
                  onKeyDown={(e) => {
                    let nextIdx: number | null = null;
                    if (e.key === "ArrowRight") nextIdx = (index + 1) % ROLE_LIST.length;
                    else if (e.key === "ArrowLeft")
                      nextIdx = (index - 1 + ROLE_LIST.length) % ROLE_LIST.length;
                    else if (e.key === "Home") nextIdx = 0;
                    else if (e.key === "End") nextIdx = ROLE_LIST.length - 1;
                    if (nextIdx !== null) {
                      e.preventDefault();
                      const nextRole = ROLE_LIST[nextIdx];
                      if (nextRole) {
                        setActiveRole(nextRole.key);
                        tabRefs.current[nextRole.key]?.focus();
                      }
                    }
                  }}
                  className={`relative z-10 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors sm:px-5 ${
                    isSelected ? "text-gold-bright" : "text-ink-dark-muted hover:text-ink-dark"
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gold-primary/25 bg-emerald-deep text-ink-light shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold-primary/15 bg-emerald-midnight px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-gold-primary/40" />
              <span className="font-mono text-xs text-ink-light-muted">{currentRole.path}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 rounded-md border border-gold-primary/20 bg-emerald-deep px-2.5 py-1 font-mono text-[11px] text-ink-light-muted sm:inline-flex">
                ⌘K Command Palette
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-gold-primary/25 bg-brand-action/40 px-2.5 py-1 font-mono text-[11px] text-gold-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
                Live · Syncing
              </span>
            </div>
          </div>

          <div
            ref={previewRef}
            id="role-tabpanel"
            role="tabpanel"
            aria-labelledby={`role-tab-${activeRole}`}
            className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="space-y-5 lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-gold-bright">
                {currentRole.badge}
              </span>
              <h3 className="font-serif text-2xl text-ink-light sm:text-3xl">
                {currentRole.title}
              </h3>
              <ul className="space-y-3.5 pt-2">
                {currentRole.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-ink-light-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-bright" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-gold-primary/20 bg-emerald-midnight/90 p-6">
                {currentRole.mockup}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
