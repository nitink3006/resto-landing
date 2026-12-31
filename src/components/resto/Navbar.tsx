import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AUTH_URL, NAV_LINKS } from "./links";

interface NavbarProps {
  scrolled: boolean;
  activeSection?: string;
}

export function Navbar({ scrolled, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 right-0 left-0 z-50 px-5 py-5 sm:px-8 lg:px-12 ${
        scrolled || mobileOpen ? "nav-scrolled" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a
          href="#hero"
          className="group flex items-center gap-3"
          aria-label="RestoOS Home"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-primary/40 bg-emerald-midnight font-serif text-lg font-semibold tracking-tight text-gold-bright transition-colors group-hover:border-gold-bright">
            R
          </span>
          <span className="font-sans text-base font-medium tracking-tight text-ink-light">
            Resto<span className="text-gold-bright">OS</span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-5 text-sm text-ink-light-muted md:flex lg:gap-8"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`transition-colors hover:text-ink-light ${
                  isActive ? "font-medium text-gold-bright" : ""
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={AUTH_URL}
            rel="noopener noreferrer"
            className="hidden rounded-lg px-3 py-2 text-sm text-ink-light-muted transition-colors hover:text-ink-light sm:inline-flex"
          >
            Sign in
          </a>
          <a
            href={AUTH_URL}
            rel="noopener noreferrer"
            className="magnetic-btn inline-flex items-center justify-center rounded-lg border border-gold-primary/25 bg-brand-action px-4 py-2.5 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover sm:px-5"
          >
            Start Free Trial
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold-primary/25 bg-emerald-midnight/80 text-ink-light transition-colors hover:border-gold-bright md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-4 max-w-7xl rounded-2xl border border-gold-primary/25 bg-emerald-midnight/98 p-4 shadow-2xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-deep text-gold-bright"
                      : "text-ink-light-muted hover:bg-emerald-deep/70 hover:text-ink-light"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-gold-primary/15 pt-3">
            <a
              href={AUTH_URL}
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-gold-primary/25 px-3 py-2.5 text-center text-sm font-medium text-ink-light transition-colors hover:border-gold-primary/50"
            >
              Sign in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
