import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AUTH_URL, FOOTER_LEGAL_LINKS, NAV_LINKS } from "./links";

interface RestoFooterProps {
  /** When rendered on sub-routes (/privacy, /terms, /refunds), anchor links route back to `/` */
  fromSubpage?: boolean;
}

export function RestoFooter({ fromSubpage = false }: RestoFooterProps) {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-gold-primary/15 bg-emerald-midnight px-5 pt-14 pb-10 text-ink-light-muted sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            {fromSubpage ? (
              <Link to="/" className="group inline-flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-primary/40 bg-emerald-deep font-serif text-base font-semibold text-gold-bright transition-colors group-hover:border-gold-bright">
                  R
                </span>
                <span className="text-base font-medium tracking-tight text-ink-light">
                  Resto<span className="text-gold-bright">OS</span>
                </span>
              </Link>
            ) : (
              <a href="#hero" className="group inline-flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-primary/40 bg-emerald-deep font-serif text-base font-semibold text-gold-bright transition-colors group-hover:border-gold-bright">
                  R
                </span>
                <span className="text-base font-medium tracking-tight text-ink-light">
                  Resto<span className="text-gold-bright">OS</span>
                </span>
              </a>
            )}
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-light-muted">
              Cloud restaurant operating system unifying QR dining, live KDS, GST-ready POS, and
              multi-branch control.
            </p>
          </div>

          {/* Product */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-gold-primary">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  {fromSubpage ? (
                    <Link
                      to="/"
                      hash={link.id}
                      className="transition-colors hover:text-gold-bright"
                    >
                      {link.label === "Demo" ? "Book a Demo" : link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="transition-colors hover:text-gold-bright">
                      {link.label === "Demo" ? "Book a Demo" : link.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                {fromSubpage ? (
                  <Link to="/" hash="faq" className="transition-colors hover:text-gold-bright">
                    FAQ
                  </Link>
                ) : (
                  <a href="#faq" className="transition-colors hover:text-gold-bright">
                    FAQ
                  </a>
                )}
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-gold-primary">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-gold-bright"
                    activeProps={{ className: "text-gold-bright font-medium" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-gold-primary">
              Account
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-ink-light-muted">
              Sign in to manage your outlets or create a new restaurant workspace.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:max-w-[220px]">
              <a
                href={AUTH_URL}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-gold-primary/30 bg-brand-action px-4 py-2.5 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover"
              >
                <span>Register</span>
                <ArrowUpRight className="h-4 w-4 text-gold-bright" aria-hidden="true" />
              </a>
              <a
                href={AUTH_URL}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-gold-primary/25 bg-emerald-deep/70 px-4 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <span>Login</span>
                <ArrowUpRight className="h-4 w-4 text-ink-light-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-gold-primary/15 pt-7 font-mono text-xs text-ink-light-muted/75 sm:flex-row">
          <p>© {year} RestoOS Hospitality Suite. All rights reserved.</p>
          <p className="text-ink-light-muted/60">GST Ready · Razorpay Verified · Multi-Branch</p>
        </div>
      </div>
    </footer>
  );
}
