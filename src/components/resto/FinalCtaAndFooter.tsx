import { AUTH_URL } from "./links";
import { RestoFooter } from "./RestoFooter";

export function FinalCtaAndFooter() {
  return (
    <>
      <section className="border-t border-gold-primary/10 bg-emerald-deep px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="cta-shimmer relative overflow-hidden rounded-2xl border border-gold-primary/30 bg-emerald-midnight px-7 py-14 text-center sm:px-14 sm:py-16">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
              Ready for Service
            </span>
            <h2 className="section-h2 mx-auto mt-3 max-w-2xl font-serif text-ink-light">
              Elevate every service from{" "}
              <span className="italic text-gold-bright">first scan to closing bell.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-ink-light-muted sm:text-base">
              Deploy RestoOS in minutes with your existing menu, GSTIN, and thermal printers.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={AUTH_URL}
                rel="noopener noreferrer"
                className="magnetic-btn inline-flex items-center gap-2 rounded-lg border border-gold-primary/30 bg-brand-action px-7 py-3.5 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover"
              >
                Start Free Trial
              </a>
              <a
                href="#contact"
                className="magnetic-btn inline-flex items-center gap-2 rounded-lg border border-gold-primary/25 px-7 py-3.5 text-sm font-medium text-ink-light transition-colors hover:border-gold-primary/50"
              >
                Book a Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <RestoFooter />
    </>
  );
}
