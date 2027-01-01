import { useEffect, useRef } from "react";
import { ensureScrollTrigger, gsap, ScrollTrigger } from "./registerGsap";

const PEAK_HOURS = [
  {
    label: "12p",
    height: "28%",
    barClass: "bg-brand-action/70",
    labelClass: "text-ink-light-muted",
  },
  {
    label: "1p",
    height: "54%",
    barClass: "bg-brand-action/85",
    labelClass: "text-ink-light-muted",
  },
  {
    label: "2p",
    height: "46%",
    barClass: "bg-brand-action/75",
    labelClass: "text-ink-light-muted",
  },
  {
    label: "4p",
    height: "22%",
    barClass: "bg-brand-action/50",
    labelClass: "text-ink-light-muted",
  },
  {
    label: "6p",
    height: "38%",
    barClass: "bg-brand-action/70",
    labelClass: "text-ink-light-muted",
  },
  { label: "7p", height: "76%", barClass: "bg-gold-primary", labelClass: "text-ink-light" },
  {
    label: "8p",
    height: "98%",
    barClass: "bg-gold-bright",
    labelClass: "font-medium text-gold-bright",
  },
  { label: "9p", height: "88%", barClass: "bg-gold-primary", labelClass: "text-ink-light" },
  {
    label: "10p",
    height: "60%",
    barClass: "bg-brand-action/80",
    labelClass: "text-ink-light-muted",
  },
  {
    label: "11p",
    height: "34%",
    barClass: "bg-brand-action/55",
    labelClass: "text-ink-light-muted",
  },
] as const;

export function FinanceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const thermalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const thermal = thermalRef.current;
    if (!section || !thermal || typeof window === "undefined") return;

    ensureScrollTrigger();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kpiCounters = Array.from(section.querySelectorAll<HTMLElement>(".kpi-counter"));
    const chartBars = Array.from(section.querySelectorAll<HTMLElement>(".chart-bar"));

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        kpiCounters.forEach((el) => {
          el.textContent = Number(el.dataset["target"] ?? 0).toLocaleString("en-IN");
        });
        gsap.set(chartBars, { scaleY: 1 });
        gsap.set(thermal, { clipPath: "inset(0% 0% 0% 0%)", y: 0 });
        return;
      }

      gsap.set(thermal, { clipPath: "inset(0% 0% 100% 0%)", y: -24 });

      ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        once: true,
        onEnter: () => {
          kpiCounters.forEach((el) => {
            const target = Number(el.dataset["target"] ?? 0);
            const proxy = { val: 0 };
            gsap.to(proxy, {
              val: target,
              duration: 1.4,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = Math.round(proxy.val).toLocaleString("en-IN");
              },
            });
          });

          gsap.to(chartBars, { scaleY: 1, duration: 0.85, stagger: 0.04, ease: "power3.out" });
          gsap.to(thermal, {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            duration: 1.15,
            ease: "power2.out",
            delay: 0.15,
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="finance"
      className="scroll-mt-20 border-t border-gold-primary/15 bg-emerald-deep px-5 py-24 text-ink-light sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-primary">
            Financial Precision
          </span>
          <h2 className="section-h2 mt-3 font-serif text-ink-light">
            Live P&amp;L intelligence &amp;{" "}
            <span className="italic text-gold-bright">day-end reconciliation.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-xl border border-gold-primary/18 bg-emerald-midnight p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                  Gross Revenue
                </p>
                <p className="mt-2 font-mono text-2xl font-medium text-ink-light tabular-nums sm:text-3xl">
                  ₹
                  <span className="kpi-counter" data-target="184620">
                    0
                  </span>
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-gold-bright">
                  +14.2% vs last Friday
                </p>
              </div>

              <div className="rounded-xl border border-gold-primary/18 bg-emerald-midnight p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                  Today&apos;s Expenses
                </p>
                <p className="mt-2 font-mono text-2xl font-medium text-ink-light tabular-nums sm:text-3xl">
                  ₹
                  <span className="kpi-counter" data-target="32450">
                    0
                  </span>
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink-light-muted">
                  Produce, Staff &amp; Utilities
                </p>
              </div>

              <div className="rounded-xl border border-gold-primary/25 bg-emerald-midnight p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold-bright">
                  Net Profit
                </p>
                <p className="mt-2 font-mono text-2xl font-medium text-gold-bright tabular-nums sm:text-3xl">
                  ₹
                  <span className="kpi-counter" data-target="152170">
                    0
                  </span>
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink-light-muted">
                  82.4% operating margin
                </p>
              </div>

              <div className="rounded-xl border border-gold-primary/18 bg-emerald-midnight p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                  Floor Utilization
                </p>
                <p className="mt-2 font-mono text-2xl font-medium text-ink-light tabular-nums sm:text-3xl">
                  <span className="kpi-counter" data-target="86">
                    0
                  </span>
                  %
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink-light-muted">
                  Avg turn time: 44 min
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-gold-primary/18 bg-emerald-midnight p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg text-ink-light">Peak Traffic Hours</h3>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-light-muted">
                    ORDERS PER HOUR · DINNER SERVICE PEAK HIGHLIGHTED
                  </p>
                </div>
                <span className="font-mono text-xs text-gold-bright">8:00 PM Peak</span>
              </div>

              <div className="flex h-44 items-end justify-between gap-2 pt-4 sm:gap-3">
                {PEAK_HOURS.map((bar) => (
                  <div
                    key={bar.label}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div
                      className={`chart-bar w-full origin-bottom scale-y-0 rounded-t ${bar.barClass}`}
                      style={{ height: bar.height }}
                    />
                    <span className={`font-mono text-[10px] ${bar.labelClass}`}>{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative z-10 flex h-5 w-full max-w-[340px] items-center justify-center rounded-t-xl border-x border-t border-gold-primary/50 bg-gradient-to-b from-[#2A261C] to-[#14120D] px-4 shadow-lg">
              <div className="h-1.5 w-full rounded-full border-b border-gold-primary/30 bg-black/90" />
            </div>

            <div
              ref={thermalRef}
              id="thermal-z-report"
              className="thermal-paper w-full max-w-[320px] px-6 py-7 font-mono text-[11px] leading-relaxed tabular-nums"
            >
              <div className="mb-3 border-b border-dashed border-ink-dark/30 pb-3 text-center">
                <p className="text-xs font-bold tracking-widest">VERDANT BISTRO · HQ</p>
                <p className="text-[10px] text-ink-dark-muted">GSTIN: 29AABCR4821F1Z5</p>
                <p className="mt-1 text-[10px] font-semibold">80MM DAY-END Z-REPORT</p>
              </div>

              <div className="mb-3 space-y-1.5 border-b border-dashed border-ink-dark/30 pb-3">
                <div className="flex justify-between">
                  <span>Gross Sales (142 Bills)</span>
                  <span>₹1,75,828.57</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST (2.5%)</span>
                  <span>₹4,395.71</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST (2.5%)</span>
                  <span>₹4,395.72</span>
                </div>
                <div className="flex justify-between border-t border-ink-dark/15 pt-1 text-xs font-bold">
                  <span>TOTAL COLLECTED</span>
                  <span>₹1,84,620.00</span>
                </div>
              </div>

              <div className="mb-4 space-y-1 border-b border-dashed border-ink-dark/30 pb-3">
                <p className="mb-1 text-[10px] font-semibold text-ink-dark-muted">
                  TENDER RECONCILIATION
                </p>
                <div className="flex justify-between">
                  <span>UPI / Razorpay (Verified)</span>
                  <span>₹1,12,480.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Card Terminal</span>
                  <span>₹48,940.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Cash Drawer</span>
                  <span>₹23,200.00</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 text-[10px] text-ink-dark-muted">
                <div>
                  <div className="mb-1 h-5 border-b border-ink-dark/40" />
                  <span>Cashier Sign</span>
                </div>
                <div>
                  <div className="mb-1 h-5 border-b border-ink-dark/40" />
                  <span>Manager Sign</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
