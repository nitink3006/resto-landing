import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { AUTH_URL } from "./links";

type BillingCycle = "monthly" | "annual";

const PLANS = [
  {
    id: "basic",
    name: "Basic",
    monthly: 999,
    annualPerMonth: 799,
    annualTotal: "₹9,588",
    description: "Essential QR ordering and GST billing for independent cafes & bistros.",
    cta: "Start with Basic",
    featured: false,
    features: [
      "Single outlet",
      "Contactless QR menu",
      "Core POS & GST billing",
      "Order history & daily expenses",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 2499,
    annualPerMonth: 1999,
    annualTotal: "₹23,988",
    description: "Real-time kitchen orchestration and deep analytics for busy dining rooms.",
    cta: "Start Pro Trial",
    featured: true,
    features: [
      "Up to 2 outlets",
      "Live Socket.IO KDS & Kitchen Board",
      "Deep revenue & peak-hour analytics",
      "Guest CRM, Loyalty Tiers & Z-Reports",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: 4999,
    annualPerMonth: 3999,
    annualTotal: "₹47,988",
    description: "Full white-label hospitality suite for multi-city restaurant groups.",
    cta: "Launch Enterprise",
    featured: false,
    features: [
      "Unlimited outlets",
      "White-label logo, color & typography",
      "Multi-branch HQ control",
      "Priority onboarding & support",
    ],
  },
] as const;

type CellValue = boolean | string;

const COMPARISON_ROWS: readonly {
  feature: string;
  basic: CellValue;
  pro: CellValue;
  enterprise: CellValue;
}[] = [
  { feature: "Outlets included", basic: "1", pro: "Up to 2", enterprise: "Unlimited" },
  { feature: "Contactless QR menu & pairings", basic: true, pro: true, enterprise: true },
  { feature: "POS billing & CGST/SGST split", basic: true, pro: true, enterprise: true },
  { feature: "Daily expense ledger", basic: true, pro: true, enterprise: true },
  { feature: "Live Socket.IO KDS & Kitchen Board", basic: false, pro: true, enterprise: true },
  { feature: "Peak-hour analytics & CSV export", basic: false, pro: true, enterprise: true },
  { feature: "Guest CRM & Loyalty tiers", basic: false, pro: true, enterprise: true },
  { feature: "80mm Day-End Z-Reports", basic: false, pro: true, enterprise: true },
  { feature: "White-label logo, color & fonts", basic: false, pro: false, enterprise: true },
  { feature: "Multi-branch HQ switcher", basic: false, pro: false, enterprise: true },
  { feature: "Priority onboarding & support", basic: false, pro: false, enterprise: true },
];

function renderCell(val: CellValue, highlighted = false) {
  if (typeof val === "string") {
    return (
      <span
        className={`font-mono text-xs font-medium ${highlighted ? "text-emerald-deep" : "text-ink-dark"}`}
      >
        {val}
      </span>
    );
  }
  if (val) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-action/12 text-brand-action">
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center text-ink-dark-muted/50">
      <Minus className="h-3.5 w-3.5" aria-label="Not included" />
    </span>
  );
}

export function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const isAnnual = billing === "annual";

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-ivory px-5 py-24 text-ink-dark sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-gold-primary">
            Transparent Pricing
          </span>
          <h2 className="section-h2 mt-3 font-serif text-ink-dark">
            Built to scale from your{" "}
            <span className="italic text-gold-primary">first dining room.</span>
          </h2>
        </div>

        {/* Monthly / Annual Billing Toggle */}
        <div className="mb-14 flex justify-center">
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 rounded-xl border border-ink-dark/10 bg-white p-1.5 shadow-sm"
          >
            <button
              type="button"
              aria-pressed={!isAnnual}
              onClick={() => setBilling("monthly")}
              className={`rounded-lg px-4 py-2 font-mono text-xs font-medium transition-colors ${
                !isAnnual
                  ? "bg-emerald-deep text-gold-bright"
                  : "text-ink-dark-muted hover:text-ink-dark"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={isAnnual}
              onClick={() => setBilling("annual")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-medium transition-colors ${
                isAnnual
                  ? "bg-emerald-deep text-gold-bright"
                  : "text-ink-dark-muted hover:text-ink-dark"
              }`}
            >
              <span>Annual</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isAnnual
                    ? "bg-gold-bright text-emerald-midnight"
                    : "bg-gold-primary/20 text-emerald-deep"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const displayPrice = isAnnual ? plan.annualPerMonth : plan.monthly;
            return (
              <div
                key={plan.id}
                className={
                  plan.featured
                    ? "relative flex flex-col justify-between rounded-2xl border-2 border-gold-primary bg-emerald-deep p-8 text-ink-light shadow-2xl"
                    : "flex flex-col justify-between rounded-2xl border border-ink-dark/10 bg-white p-8"
                }
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-gold-bright px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-midnight">
                    Popular
                  </span>
                )}
                <div>
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      plan.featured ? "text-gold-bright" : "text-ink-dark-muted"
                    }`}
                  >
                    {plan.name}
                  </span>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span
                      className={`font-mono text-4xl font-medium tabular-nums ${
                        plan.featured ? "text-ink-light" : "text-ink-dark"
                      }`}
                    >
                      ₹{displayPrice.toLocaleString("en-IN")}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.featured ? "text-ink-light-muted" : "text-ink-dark-muted"
                      }`}
                    >
                      /mo
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 font-mono text-[11px] ${
                      plan.featured ? "text-gold-bright/85" : "text-brand-action"
                    }`}
                  >
                    {isAnnual
                      ? `Billed annually at ${plan.annualTotal}/yr`
                      : "Billed monthly · + applicable GST"}
                  </p>
                  <p
                    className={`mt-3 text-sm ${
                      plan.featured ? "text-ink-light-muted" : "text-ink-dark-muted"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <ul
                    className={`mt-7 space-y-3 text-sm ${
                      plan.featured ? "text-ink-light" : "text-ink-dark"
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            plan.featured ? "bg-gold-bright" : "bg-brand-action"
                          }`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={AUTH_URL}
                  rel="noopener noreferrer"
                  className={
                    plan.featured
                      ? "magnetic-btn mt-8 inline-flex w-full items-center justify-center rounded-lg bg-gold-primary py-3 text-sm font-semibold text-emerald-midnight transition-colors hover:bg-gold-bright"
                      : plan.id === "enterprise"
                        ? "magnetic-btn mt-8 inline-flex w-full items-center justify-center rounded-lg bg-brand-action py-3 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover"
                        : "magnetic-btn mt-8 inline-flex w-full items-center justify-center rounded-lg border border-ink-dark/20 py-3 text-sm font-medium text-ink-dark transition-colors hover:border-ink-dark"
                  }
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Side-by-Side Feature Comparison Matrix */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-ink-dark/10 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-dark/8 px-6 py-4">
            <h3 className="font-serif text-lg font-medium text-ink-dark">Compare plans</h3>
            <span className="font-mono text-[11px] text-ink-dark-muted">
              All plans exclude applicable GST · Prices shown in INR
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink-dark/8 bg-ivory/60 font-mono text-[11px] uppercase tracking-wider text-ink-dark-muted">
                  <th className="px-6 py-3.5 font-medium">Capability</th>
                  <th className="px-4 py-3.5 text-center font-medium">Basic</th>
                  <th className="bg-emerald-deep/[0.04] px-4 py-3.5 text-center font-semibold text-emerald-deep">
                    Pro
                  </th>
                  <th className="px-4 py-3.5 text-center font-medium">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-ink-dark/6 last:border-b-0 hover:bg-ivory/40"
                  >
                    <td className="px-6 py-3.5 text-ink-dark">{row.feature}</td>
                    <td className="px-4 py-3.5 text-center">{renderCell(row.basic)}</td>
                    <td className="bg-emerald-deep/[0.04] px-4 py-3.5 text-center">
                      {renderCell(row.pro, true)}
                    </td>
                    <td className="px-4 py-3.5 text-center">{renderCell(row.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-10 text-center font-mono text-xs text-ink-dark-muted">
          No card required to start a trial ·{" "}
          <a
            href="#contact"
            className="font-medium text-brand-action underline-offset-4 transition-colors hover:underline"
          >
            Need a custom rollout? Book a demo →
          </a>
        </p>
      </div>
    </section>
  );
}
