import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-deep px-4 text-ink-light">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl font-medium text-gold-bright">404</h1>
        <h2 className="mt-4 font-serif text-xl font-medium text-ink-light">Page not found</h2>
        <p className="mt-2 text-sm text-ink-light-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg border border-gold-primary/30 bg-brand-action px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-deep px-4 text-ink-light">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-xl font-medium tracking-tight text-ink-light">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-ink-light-muted">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-lg border border-gold-primary/30 bg-brand-action px-4 py-2 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-gold-primary/25 bg-emerald-midnight px-4 py-2 text-sm font-medium text-ink-light transition-colors hover:border-gold-primary/50"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RestoOS — Cloud Restaurant Operating System" },
      {
        name: "description",
        content:
          "Run every table, kitchen ticket, and outlet — without the friction. The luxury hospitality operating system for modern restaurants.",
      },
      { property: "og:title", content: "RestoOS — Cloud Restaurant Operating System" },
      {
        property: "og:description",
        content:
          "Run every table, kitchen ticket, and outlet — without the friction. The luxury hospitality operating system for modern restaurants.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.jpg" },
      { name: "twitter:title", content: "RestoOS — Cloud Restaurant Operating System" },
      {
        name: "twitter:description",
        content:
          "Run every table, kitchen ticket, and outlet — without the friction. The luxury hospitality operating system for modern restaurants.",
      },
      { name: "theme-color", content: "#0C231A" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <HeadContent />
      </head>
      <body className="selection:bg-gold-primary/30 selection:text-ink-light">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
