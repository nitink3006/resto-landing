import { useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { RestoFooter } from "./RestoFooter";

interface LegalSection {
  id: string;
  heading: string;
  body: ReactNode;
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}

export function LegalPageLayout({
  eyebrow,
  title,
  summary,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-emerald-deep text-ink-light">
      <header className="sticky top-0 z-40 border-b border-gold-primary/20 bg-emerald-midnight/90 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3" aria-label="RestoOS Home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-primary/40 bg-emerald-deep font-serif text-lg font-semibold text-gold-bright transition-colors group-hover:border-gold-bright">
              R
            </span>
            <span className="font-sans text-base font-medium tracking-tight text-ink-light">
              Resto<span className="text-gold-bright">OS</span>
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-gold-primary/25 bg-emerald-deep/70 px-3.5 py-2 font-mono text-xs text-ink-light transition-colors hover:border-gold-bright"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold-bright" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="border-b border-gold-primary/20 pb-10">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
            {eyebrow}
          </span>
          <h1 className="section-h2 mt-3 font-serif text-ink-light">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-light-muted">{summary}</p>
          <p className="mt-5 font-mono text-xs text-ink-light-muted/80">
            Last updated: <span className="text-gold-bright">{lastUpdated}</span>
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-gold-primary/25 bg-emerald-midnight/80 p-4 font-mono text-xs leading-relaxed text-ink-light-muted">
          <span className="text-gold-bright">Template notice:</span> Review and update your
          registered legal entity name, support email, and governing jurisdiction with legal counsel
          before publishing commercially.
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-primary">
                On this page
              </p>
              <ul className="space-y-2 border-l border-gold-primary/20 pl-4 text-sm text-ink-light-muted">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="transition-colors hover:text-gold-bright">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <article className="space-y-10 lg:col-span-8">
            {sections.map((section, idx) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <p className="font-mono text-[11px] text-gold-primary">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-ink-light">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
                  {section.body}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>

      <RestoFooter fromSubpage />
    </div>
  );
}
