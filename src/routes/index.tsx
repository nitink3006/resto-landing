import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Menu,
  X,
  UtensilsCrossed,
  LayoutDashboard,
  TrendingUp,
  ArrowRight,
  Star,
  CheckCircle2,
  ChefHat,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/resto-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resto — Streamline Your Restaurant's Success" },
      {
        name: "description",
        content:
          "Resto is the all-in-one restaurant management platform for seamless ordering, table management, and real-time analytics.",
      },
      {
        property: "og:title",
        content: "Resto — Streamline Your Restaurant's Success",
      },
      {
        property: "og:description",
        content:
          "All-in-one restaurant management: ordering, tables, and analytics in one beautiful platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-foreground">
              Resto
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/login">Get Started Free</Link>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border md:hidden">
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-4">
                <Button variant="outline" asChild>
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild>
                  <Link to="/login">Get Started Free</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-[500px] w-[500px] translate-x-1/3 translate-y-1/3 rounded-full bg-accent/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  <span>Rated 4.9/5 by 500+ restaurants</span>
                </div>
                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Streamline Your Restaurant&apos;s{" "}
                  <span className="text-primary">Success</span>
                </h1>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                  The all-in-one platform that helps restaurants manage orders, tables, and
                  analytics—so you can focus on delivering unforgettable dining experiences.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button size="lg" className="group" asChild>
                    <Link to="/login">
                      Get Started Free
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link to="/login">Book a Demo</Link>
                  </Button>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  {["No credit card required", "14-day free trial", "Cancel anytime"].map(
                    (item) => (
                      <div key={item} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{item}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/20 via-primary/5 to-accent/30 blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                  <img
                    src={heroImage}
                    alt="Resto restaurant management dashboard preview"
                    width={1280}
                    height={720}
                    className="w-full"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="border-y border-border bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 text-center sm:grid-cols-3">
              <div>
                <div className="font-display text-4xl font-bold text-foreground">500+</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">
                  Restaurants trust Resto
                </div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-foreground">2.5M+</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">
                  Orders processed monthly
                </div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-foreground">99.9%</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">
                  Platform uptime
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything you need to run a smarter restaurant
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Powerful tools designed for busy kitchens, floor staff, and owners.
              </p>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={<UtensilsCrossed className="h-6 w-6" />}
                title="Seamless Ordering"
                description="Take orders from any channel—dine-in, takeaway, or delivery—and send them straight to the kitchen in real time."
              />
              <FeatureCard
                icon={<LayoutDashboard className="h-6 w-6" />}
                title="Table Management"
                description="Visualize your floor plan, track table status, and turn tables faster with intelligent seating suggestions."
              />
              <FeatureCard
                icon={<TrendingUp className="h-6 w-6" />}
                title="Real-Time Analytics"
                description="Monitor sales, peak hours, and menu performance with live dashboards that help you make better decisions."
              />
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Up and running in minutes
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A simple three-step path to a more efficient restaurant.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Set up your menu",
                  description:
                    "Import dishes, modifiers, and pricing in just a few clicks.",
                },
                {
                  step: "02",
                  title: "Configure your floor",
                  description:
                    "Draw your dining room and connect printers, KDS, and payment terminals.",
                },
                {
                  step: "03",
                  title: "Start serving guests",
                  description:
                    "Take your first order and watch your operations run like clockwork.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="font-display text-5xl font-bold text-primary/20">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Teaser */}
        <section id="pricing" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center sm:px-16 lg:py-20">
              <div className="absolute left-0 top-0 h-full w-full opacity-10">
                <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-white blur-2xl" />
                <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-white blur-2xl" />
              </div>
              <div className="relative">
                <h2 className="font-display text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                  Ready to transform your restaurant?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/90">
                  Join 500+ restaurants using Resto to save time, reduce errors, and grow revenue.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button size="lg" variant="secondary" className="group" asChild>
                    <Link to="/login">
                      Get Started Free
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                    asChild
                  >
                    <Link to="/login">Book a Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-1">
              <Link to="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ChefHat className="h-4 w-4" />
                </div>
                <span className="font-display text-lg font-bold text-foreground">Resto</span>
              </Link>
              <p className="mt-4 text-sm text-muted-foreground">
                The modern platform for restaurant management and growth.
              </p>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground">Product</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-foreground">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-foreground">
                    How it Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground">Support</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Resto. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
