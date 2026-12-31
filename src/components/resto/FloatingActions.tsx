import { useEffect, useState } from "react";
import { ArrowUp, Calendar } from "lucide-react";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6"
      aria-label="Quick actions"
    >
      <a
        href="#contact"
        className="inline-flex items-center gap-2 rounded-full border border-gold-primary/40 bg-emerald-midnight/95 px-4 py-2.5 font-mono text-xs font-medium text-gold-bright shadow-xl backdrop-blur-md transition-colors hover:border-gold-bright hover:bg-emerald-deep"
      >
        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Book Demo</span>
      </a>
      <a
        href="#hero"
        aria-label="Back to top"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-primary/35 bg-emerald-midnight/95 text-ink-light shadow-xl backdrop-blur-md transition-colors hover:border-gold-bright hover:text-gold-bright"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

