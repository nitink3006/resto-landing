import { useEffect, useRef, useState } from "react";
import { ensureScrollTrigger, gsap, ScrollTrigger } from "./registerGsap";

interface WorkflowSectionProps {
  onScrollToY: (targetY: number) => void;
}

const WORKFLOW_STAGES = [
  {
    step: "01 · GUEST SCANS QR",
    pill: "Placed",
    description: (
      <>
        Contactless <span className="font-mono text-xs text-ink-light">/menu/:slug</span> with table
        auto-detect, Veg/Non-Veg filters, dish customizations, pairings &amp; live status tracker.
      </>
    ),
  },
  {
    step: "02 · LIVE KDS TICKET",
    pill: "Cooking",
    description: (
      <>
        Socket.IO Kanban (<span className="text-ink-light">New → Preparing → Ready</span>),
        item-level Done checkoffs, urgency prep timers &amp; 1-click chef reassignment.
      </>
    ),
  },
  {
    step: "03 · SPLIT / RAZORPAY PAY",
    pill: "Paid",
    description: (
      <>
        Cash, UPI, Card, Split Billing,{" "}
        <span className="text-ink-light">Razorpay HMAC-SHA256 webhook verification</span>, and
        1-click WhatsApp receipt sharing.
      </>
    ),
  },
  {
    step: "04 · GST BILL & Z-REPORT",
    pill: "Reconciled",
    description: (
      <>
        Automatic <span className="font-mono text-xs text-ink-light">CGST + SGST</span> split,
        service charge, 80mm thermal bill &amp; Day-End Z-Report with signature lines.
      </>
    ),
  },
] as const;

const STAGE_BADGES = [
  "STAGE 01 · PLACED",
  "STAGE 02 · COOKING",
  "STAGE 03 · PAID",
  "STAGE 04 · RECONCILED",
] as const;

const PIPELINE_LABELS = [
  { label: "01 Placed", align: "text-left" },
  { label: "02 Cooking", align: "text-center" },
  { label: "03 Paid", align: "text-center" },
  { label: "04 Reconciled", align: "text-right" },
] as const;

const CHEFS = ["Arjun (3 active)", "Vikram (1 active)", "Sana (2 active)"] as const;

type PayMode = "upi" | "split" | "card";

const PAY_DATA: Record<PayMode, { amt: string; note: string }> = {
  upi: { amt: "₹1,208.00", note: "Webhook ID: pay_Q8xK92mN01 · Settled instantly" },
  split: { amt: "₹604.00 × 2", note: "Split equally by 2 guests · Both UPI links paid" },
  card: { amt: "₹1,208.00", note: "POS Card Terminal · Auth #849201 reconciled" },
};

const PAY_TABS: readonly { mode: PayMode; label: string }[] = [
  { mode: "upi", label: "Razorpay UPI" },
  { mode: "split", label: "Split (2 Ways)" },
  { mode: "card", label: "Card / Cash" },
];

export function WorkflowSection({ onScrollToY }: WorkflowSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeStageRef = useRef(0);

  const [activeStage, setActiveStage] = useState(0);
  const [vegOnly, setVegOnly] = useState(false);
  const [chefIdx, setChefIdx] = useState(0);
  const [payMode, setPayMode] = useState<PayMode>("upi");
  const [checkedItems, setCheckedItems] = useState({ naan: true, dal: false });
  const [kdsSeconds, setKdsSeconds] = useState(252);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setKdsSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const kdsTimerText = `${String(Math.floor(kdsSeconds / 60)).padStart(2, "0")}:${String(
    kdsSeconds % 60,
  ).padStart(2, "0")}`;

  useEffect(() => {
    const pinEl = pinRef.current;
    const spineEl = spineRef.current;
    if (!pinEl || !spineEl || typeof window === "undefined") return;

    ensureScrollTrigger();

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: "+=2400",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(spineEl, { scaleY: p });
          const nextIdx = Math.min(3, Math.floor(p * 4));
          if (nextIdx !== activeStageRef.current) {
            activeStageRef.current = nextIdx;
            setActiveStage(nextIdx);
          }
        },
      });
      scrollTriggerRef.current = trigger;

      return () => {
        scrollTriggerRef.current = null;
        trigger.kill();
      };
    });

    mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
      gsap.set(spineEl, { scaleY: 1 });
    });

    return () => {
      scrollTriggerRef.current = null;
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      screen,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
    );
  }, [activeStage]);

  const handleSelectStage = (idx: number) => {
    const trigger = scrollTriggerRef.current;
    if (trigger && window.innerWidth >= 1024) {
      const targetProgress = Math.min(0.95, idx * 0.25 + 0.08);
      const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
      onScrollToY(targetY);
      return;
    }
    activeStageRef.current = idx;
    setActiveStage(idx);
  };

  const payInfo = PAY_DATA[payMode];
  const currentChef = CHEFS[chefIdx] ?? CHEFS[0];
  const stageBadge = STAGE_BADGES[activeStage] ?? STAGE_BADGES[0];

  return (
    <section
      ref={sectionRef}
      id="workflow"
      className="scroll-mt-20 relative border-t border-gold-primary/15 bg-emerald-midnight"
    >
      <div
        ref={pinRef}
        id="order-flow-pin"
        className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 lg:min-h-screen lg:px-12 lg:py-24"
      >
        <div className="mb-10 max-w-2xl lg:mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-primary">
            End-to-End Service Choreography
          </span>
          <h2 className="section-h2 mt-3 font-serif text-ink-light">
            From table scan to <span className="italic text-gold-bright">reconciled Z-report.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Vertical Champagne-Gold Spine + 4 Clickable Stage Cards */}
          <div className="relative pl-7 sm:pl-9 lg:col-span-5">
            <div className="absolute top-2 bottom-2 left-2 w-[1px] bg-gold-primary/15" />
            <div
              ref={spineRef}
              id="flow-progress-spine"
              className="absolute top-2 bottom-2 left-2 w-[2px] origin-top scale-y-0 bg-gold-bright"
            />

            <div className="space-y-4">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <div
                    key={stage.step}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectStage(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectStage(idx);
                      }
                    }}
                    className={`cursor-pointer rounded-xl border p-4 transition-all duration-300 sm:p-5 ${
                      isActive
                        ? "border-gold-primary/40 bg-emerald-deep/90 opacity-100 hover:border-gold-primary/60"
                        : "border-gold-primary/10 bg-emerald-deep/30 opacity-100 hover:border-gold-primary/40 lg:opacity-60"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="font-mono text-xs tracking-wider text-gold-bright">
                        {stage.step}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                          isActive
                            ? "border-gold-primary/30 bg-gold-primary/15 text-gold-bright"
                            : "border-gold-primary/20 bg-emerald-midnight text-ink-light-muted"
                        }`}
                      >
                        {stage.pill}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-ink-light-muted sm:text-sm">
                      {stage.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sleek Brushed-Brass Framed Live RestoOS Product Stage */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-gold-primary/35 bg-emerald-deep shadow-2xl">
              {/* Top Live Order Pipeline Bar */}
              <div className="border-b border-gold-primary/20 bg-emerald-midnight px-5 py-4 sm:px-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-gold-bright" />
                    <span className="font-mono text-xs font-medium text-ink-light">
                      ORD-4029 · Table 06
                    </span>
                  </div>
                  <span
                    aria-live="polite"
                    className="rounded border border-gold-primary/35 bg-brand-action/60 px-2.5 py-0.5 font-mono text-[11px] text-gold-bright"
                  >
                    {stageBadge}
                  </span>
                </div>

                <div className="relative pt-1">
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-gold-primary/15">
                    <div
                      className="h-full bg-gold-bright transition-all duration-500 ease-out"
                      style={{ width: `${(activeStage + 1) * 25}%` }}
                    />
                  </div>
                  <div className="mt-2 grid grid-cols-4 font-mono text-[10px] text-ink-light-muted">
                    {PIPELINE_LABELS.map((item, idx) => (
                      <span
                        key={item.label}
                        className={`${item.align} ${idx <= activeStage ? "text-gold-bright" : ""} ${
                          idx === activeStage ? "font-medium" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Interactive Stage Viewport */}
              <div className="relative min-h-[395px] bg-emerald-deep/95 p-5 sm:p-6">
                <div ref={screenRef} key={activeStage}>
                  {activeStage === 0 && (
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] text-gold-bright">
                            /menu/atelier · Table 06 Auto-Detected
                          </span>
                          <h3 className="mt-0.5 font-serif text-lg text-ink-light">
                            Contactless Guest QR Menu
                          </h3>
                        </div>
                        <button
                          type="button"
                          aria-pressed={vegOnly}
                          onClick={() => setVegOnly((prev) => !prev)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                            vegOnly
                              ? "border-emerald-400/70 bg-emerald-950 text-emerald-300"
                              : "border-gold-primary/30 bg-emerald-midnight text-ink-light hover:border-gold-bright"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              vegOnly ? "bg-emerald-400" : "bg-ink-light-muted/60"
                            }`}
                          />
                          <span>Veg Only: {vegOnly ? "ON" : "OFF"}</span>
                        </button>
                      </div>

                      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="flex flex-col justify-between rounded-xl border border-gold-primary/20 bg-emerald-midnight/90 p-3.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] text-emerald-400">
                                ● VEG · BESTSELLER
                              </span>
                              <p className="mt-0.5 text-sm font-medium text-ink-light">
                                Dal Makhani (24h Slow)
                              </p>
                              <p className="mt-0.5 text-[11px] text-ink-light-muted">
                                Add-on: Smoked Butter (+₹40)
                              </p>
                            </div>
                            <span className="font-mono text-xs text-gold-bright tabular-nums">
                              ₹388
                            </span>
                          </div>
                        </div>
                        <div
                          className={`flex flex-col justify-between rounded-xl border border-gold-primary/20 bg-emerald-midnight/90 p-3.5 transition-opacity ${
                            vegOnly ? "opacity-30" : "opacity-100"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] text-amber-400">
                                ▲ NON-VEG · CHEF SPECIAL
                              </span>
                              <p className="mt-0.5 text-sm font-medium text-ink-light">
                                Charred Lamb Seekh
                              </p>
                              <p className="mt-0.5 text-[11px] text-ink-light-muted">
                                Spice: Medium · Mint Chutney
                              </p>
                            </div>
                            <span className="font-mono text-xs text-gold-bright tabular-nums">
                              ₹540
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold-primary/25 bg-brand-action/25 p-3.5">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-gold-bright">
                            Goes Well With
                          </span>
                          <p className="mt-0.5 text-xs text-ink-light">
                            Truffle Butter Naan (2 pcs) · ₹180
                          </p>
                        </div>
                        <span className="rounded border border-gold-primary/30 bg-emerald-midnight px-2.5 py-1 font-mono text-[11px] text-gold-bright">
                          Added to Cart
                        </span>
                      </div>
                    </div>
                  )}

                  {activeStage === 1 && (
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] text-gold-bright">
                            SOCKET.IO LIVE KDS · TANDOOR &amp; CURRIES
                          </span>
                          <h3 className="mt-0.5 font-serif text-lg text-ink-light">
                            Live Kitchen Kanban &amp; Chef Load
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setChefIdx((prev) => (prev + 1) % CHEFS.length)}
                          className="rounded-lg border border-gold-primary/30 bg-emerald-midnight px-3 py-1.5 font-mono text-[11px] text-gold-bright transition-colors hover:border-gold-bright"
                        >
                          Chef: <span>{currentChef}</span> ↻
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-gold-primary/15 bg-emerald-midnight/60 p-3">
                          <p className="mb-2.5 font-mono text-[10px] text-ink-light-muted">
                            NEW (1)
                          </p>
                          <div className="rounded-lg border border-gold-primary/15 bg-emerald-deep p-2.5 text-xs">
                            <div className="flex justify-between font-mono text-[10px] text-ink-light-muted">
                              <span>ORD-4031</span>
                              <span>T-02</span>
                            </div>
                            <p className="mt-1 text-ink-light">1x Burrata Chaat</p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-gold-primary/45 bg-emerald-midnight p-3">
                          <div className="mb-2.5 flex items-center justify-between font-mono text-[10px]">
                            <span className="text-gold-bright">PREPARING (1)</span>
                            <span className="text-gold-bright tabular-nums">{kdsTimerText}</span>
                          </div>
                          <div className="space-y-2 rounded-lg border border-gold-primary/25 bg-emerald-deep p-2.5 text-xs">
                            <div className="flex justify-between font-mono text-[10px] text-gold-bright">
                              <span>ORD-4029</span>
                              <span>TABLE 06</span>
                            </div>
                            <label className="flex cursor-pointer items-center gap-2 text-ink-light">
                              <input
                                type="checkbox"
                                checked={checkedItems.naan}
                                onChange={(e) =>
                                  setCheckedItems((prev) => ({ ...prev, naan: e.target.checked }))
                                }
                                className="rounded accent-[#C89B3C]"
                              />
                              <span
                                className={`text-[11px] transition-colors ${
                                  checkedItems.naan ? "text-ink-light-muted line-through" : ""
                                }`}
                              >
                                2x Truffle Naan
                              </span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-2 text-ink-light">
                              <input
                                type="checkbox"
                                checked={checkedItems.dal}
                                onChange={(e) =>
                                  setCheckedItems((prev) => ({ ...prev, dal: e.target.checked }))
                                }
                                className="rounded accent-[#C89B3C]"
                              />
                              <span
                                className={`text-[11px] transition-colors ${
                                  checkedItems.dal ? "text-ink-light-muted line-through" : ""
                                }`}
                              >
                                1x Dal Makhani
                              </span>
                            </label>
                            {checkedItems.naan && checkedItems.dal && (
                              <p className="rounded bg-brand-action/40 px-2 py-1 text-center font-mono text-[10px] text-gold-bright">
                                ✓ Ready to Pass
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="rounded-xl border border-gold-primary/15 bg-emerald-midnight/60 p-3">
                          <p className="mb-2.5 font-mono text-[10px] text-emerald-400">READY (1)</p>
                          <div className="rounded-lg border border-emerald-500/30 bg-emerald-deep p-2.5 text-xs">
                            <div className="flex justify-between font-mono text-[10px] text-emerald-400">
                              <span>ORD-4026</span>
                              <span>T-04</span>
                            </div>
                            <p className="mt-1 text-ink-light">2x Paneer Tikka</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStage === 2 && (
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] text-gold-bright">
                            RAZORPAY CHECKOUT · SPLIT BILLING
                          </span>
                          <h3 className="mt-0.5 font-serif text-lg text-ink-light">
                            Instant Multi-Tender Settlement
                          </h3>
                        </div>
                        <span className="rounded border border-gold-primary/35 bg-brand-action/40 px-2.5 py-1 font-mono text-[10px] text-gold-bright">
                          HMAC-SHA256 Verified
                        </span>
                      </div>

                      <div className="mb-4 flex flex-wrap gap-2">
                        {PAY_TABS.map((tab) => {
                          const isSelected = tab.mode === payMode;
                          return (
                            <button
                              key={tab.mode}
                              type="button"
                              onClick={() => setPayMode(tab.mode)}
                              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                                isSelected
                                  ? "bg-gold-primary font-semibold text-emerald-midnight"
                                  : "border border-gold-primary/20 bg-emerald-midnight text-ink-light-muted hover:border-gold-primary/40"
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-col justify-between gap-4 rounded-xl border border-gold-primary/25 bg-emerald-midnight p-4 sm:flex-row sm:items-center">
                        <div>
                          <p className="font-mono text-xs text-ink-light-muted">
                            SETTLEMENT AMOUNT
                          </p>
                          <p className="mt-1 font-mono text-2xl font-semibold text-gold-bright tabular-nums">
                            {payInfo.amt}
                          </p>
                          <p className="mt-1 text-xs text-ink-light-muted">{payInfo.note}</p>
                        </div>
                        <div className="flex flex-col items-start gap-2 sm:items-end">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-gold-primary/30 bg-brand-action px-3 py-1.5 font-mono text-xs text-ink-light">
                            ✓ Paid &amp; Reconciled
                          </span>
                          <span className="font-mono text-[11px] text-gold-bright/90">
                            WhatsApp Receipt Ready →
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStage === 3 && (
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] text-gold-bright">
                            AUTO GST SPLIT · 80MM THERMAL
                          </span>
                          <h3 className="mt-0.5 font-serif text-lg text-ink-light">
                            Tax-Compliant Bill &amp; Z-Report
                          </h3>
                        </div>
                        <span className="rounded border border-gold-primary/30 bg-emerald-midnight px-2.5 py-1 font-mono text-[10px] text-gold-bright">
                          GSTIN Verified
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2 rounded-xl border border-gold-primary/20 bg-emerald-midnight p-4 font-mono text-xs tabular-nums">
                          <div className="flex justify-between text-ink-light-muted">
                            <span>Subtotal</span>
                            <span className="text-ink-light">₹1,150.48</span>
                          </div>
                          <div className="flex justify-between text-ink-light-muted">
                            <span>CGST (2.5%)</span>
                            <span className="text-ink-light">₹28.76</span>
                          </div>
                          <div className="flex justify-between text-ink-light-muted">
                            <span>SGST (2.5%)</span>
                            <span className="text-ink-light">₹28.76</span>
                          </div>
                          <div className="flex justify-between border-t border-gold-primary/20 pt-2 font-semibold text-gold-bright">
                            <span>GRAND TOTAL</span>
                            <span>₹1,208.00</span>
                          </div>
                        </div>

                        <div className="space-y-1.5 rounded-xl bg-ivory p-4 font-mono text-[11px] text-ink-dark tabular-nums">
                          <p className="border-b border-dashed border-ink-dark/30 pb-1.5 text-center font-bold">
                            80MM DAY-END Z-REPORT
                          </p>
                          <div className="flex justify-between">
                            <span>Bills Closed</span>
                            <span>142</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Net Revenue</span>
                            <span>₹1,84,620</span>
                          </div>
                          <div className="grid grid-cols-2 gap-3 pt-3 text-[9px] text-ink-dark-muted">
                            <div className="border-t border-ink-dark/40 pt-1">Cashier Sign</div>
                            <div className="border-t border-ink-dark/40 pt-1">Manager Sign</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
