import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Does RestoOS work with existing tablets and 80mm thermal printers?",
    a: "Yes. RestoOS runs in the browser across iPads, Android tablets, laptops, and phones with zero native app install required. Bills and Day-End Z-Reports are formatted directly for standard 80mm thermal printers alongside 1-click WhatsApp digital receipts.",
  },
  {
    q: "How long does menu setup and onboarding take?",
    a: "Single-outlet cafes and bistros typically go live within minutes. Add categories, Veg/Non-Veg flags, dish customizations, combos, and table QR codes from one dashboard — and Enterprise teams receive priority onboarding support for multi-branch rollouts.",
  },
  {
    q: "Does it handle GSTIN, CGST/SGST splits, and Day-End Z-Reports?",
    a: "Yes. POS direct bills and QR table orders automatically calculate CGST + SGST splits, service charges, and loyalty redemptions under your outlet GSTIN. Closing service generates an 80mm Day-End Z-Report with tender reconciliation and Cashier/Manager sign-off lines.",
  },
  {
    q: "What happens when multiple guests order on shared restaurant Wi-Fi?",
    a: "RestoOS uses Wi-Fi safe per-table QR rate limiting instead of blocking shared IP addresses, so busy dining rooms on a single router never lock out genuine guests placing orders.",
  },
  {
    q: "How are Razorpay online payments verified?",
    a: "Every Razorpay UPI, Card, and split-bill webhook callback is verified server-side with HMAC-SHA256 signatures, preventing spoofed payment confirmations and keeping your tender ledger reconciled.",
  },
  {
    q: "Can we manage multiple branches with different prices or branding?",
    a: "Yes. HQ owners switch instantly between outlets while keeping branch-level price and availability overrides. Enterprise includes full white-label logo, accent color, and typography across both admin screens and guest QR menus.",
  },
  {
    q: "Is a credit card required for the trial, and can we cancel anytime?",
    a: "No credit card is required to start a trial. Monthly subscriptions can be cancelled anytime before the next renewal date — your outlets keep access through the end of the active billing period.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-ink-dark/8 bg-ivory px-5 py-24 text-ink-dark sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-gold-primary">
            Common Questions
          </span>
          <h2 className="section-h2 mt-3 font-serif text-ink-dark">
            Everything owners ask{" "}
            <span className="italic text-gold-primary">before opening service.</span>
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          className="overflow-hidden rounded-2xl border border-ink-dark/10 bg-white shadow-sm"
        >
          {FAQS.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="border-ink-dark/8 px-6 last:border-b-0 sm:px-8"
            >
              <AccordionTrigger className="py-5 text-left font-serif text-base font-medium text-ink-dark no-underline hover:text-brand-action hover:no-underline sm:text-lg [&>svg]:text-gold-primary">
                <span className="flex items-baseline gap-3.5 pr-4">
                  <span className="font-mono text-[11px] font-normal text-gold-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pl-8 text-sm leading-relaxed text-ink-dark-muted sm:pl-9 sm:text-[15px]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-8 text-center text-sm text-ink-dark-muted">
          Still have a question about your setup?{" "}
          <a
            href="#contact"
            className="font-medium text-brand-action underline-offset-4 transition-colors hover:underline"
          >
            Ask our team during a live demo →
          </a>
        </p>
      </div>
    </section>
  );
}

