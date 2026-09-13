import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
  Quote,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MessageSquare,
  ChevronRight,
} from "lucide-react";

import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/resto-dashboard.jpg";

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
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  restaurant: z.string().trim().min(2, "Restaurant name is required").max(100),
  phone: z.string().trim().min(6, "Please enter a valid phone number").max(30),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

type ContactFormData = z.infer<typeof contactSchema>;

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

          <nav className="hidden items-center gap-8 lg:flex">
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

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <a href="https://resto-sigma-three.vercel.app/login" rel="noopener noreferrer">Get Started Free</a>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-foreground lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border lg:hidden">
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
                  <a href="https://resto-sigma-three.vercel.app/login" rel="noopener noreferrer">Get Started Free</a>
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
                    <a href="https://resto-sigma-three.vercel.app/login" rel="noopener noreferrer">
                      Get Started Free
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="#contact">Book a Demo</a>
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
                    alt="Resto dashboard showing revenue, orders and recent order activity"
                    width={1280}
                    height={800}
                    className="h-auto w-full"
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

        {/* Testimonials */}
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Loved by restaurant owners
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                See how Resto helps teams save time and serve more guests.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                {
                  quote:
                    "Resto cut our order errors by half and sped up table turns dramatically. The analytics alone paid for the subscription.",
                  name: "Anita Sharma",
                  role: "Owner, Spice Garden",
                  initials: "AS",
                },
                {
                  quote:
                    "The floor plan view is a game changer. My hosts seat guests faster and the kitchen never misses a modifier.",
                  name: "Rahul Mehta",
                  role: "General Manager, Urban Plate",
                  initials: "RM",
                },
                {
                  quote:
                    "We switched from three separate tools to Resto. Everything is connected and our weekend rush is finally manageable.",
                  name: "Priya Nair",
                  role: "Co-founder, The Coastal Kitchen",
                  initials: "PN",
                },
              ].map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="relative rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/20" />
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="mt-4 leading-relaxed text-foreground">{testimonial.quote}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold text-accent-foreground">
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Start free, then scale as your restaurant grows.
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {[
                {
                  name: "Free",
                  price: "₹0",
                  period: "/month",
                  description: "Everything a single small kitchen needs to get started.",
                  features: [
                    "Up to 100 orders/month",
                    "Menu builder",
                    "Basic table management",
                    "QR ordering",
                    "Email support",
                  ],
                  cta: "Get started free",
                  featured: false,
                },
                {
                  name: "Pro",
                  price: "₹2,499",
                  period: "/month",
                  description: "For growing restaurants that need full control.",
                  features: [
                    "Unlimited orders",
                    "Advanced floor plan",
                    "Real-time analytics",
                    "Kitchen display system",
                    "Staff accounts (up to 10)",
                    "Priority support",
                  ],
                  cta: "Start free trial",
                  featured: true,
                },
                {
                  name: "Business",
                  price: "₹4,999",
                  period: "/month",
                  description: "Multi-location groups and hospitality brands.",
                  features: [
                    "Everything in Pro",
                    "Unlimited locations",
                    "Multi-branch reporting",
                    "Custom domain & white-labeling",
                    "API access",
                    "Dedicated account manager",
                  ],
                  cta: "Start free trial",
                  featured: false,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={cn(
                    "relative flex flex-col rounded-2xl border p-8 shadow-sm transition-all hover:shadow-lg",
                    plan.featured
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card",
                  )}
                >
                  {plan.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                      Most Popular
                    </div>
                  )}
                  <h3
                    className={cn(
                      "font-display text-xl font-semibold",
                      plan.featured ? "text-primary-foreground" : "text-foreground",
                    )}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm",
                      plan.featured ? "text-primary-foreground/80" : "text-muted-foreground",
                    )}
                  >
                    {plan.description}
                  </p>
                  <div className="mt-4 flex items-baseline">
                    <span
                      className={cn(
                        "font-display text-4xl font-bold",
                        plan.featured ? "text-primary-foreground" : "text-foreground",
                      )}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={cn(
                        "ml-1 text-sm",
                        plan.featured ? "text-primary-foreground/80" : "text-muted-foreground",
                      )}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <CheckCircle2
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            plan.featured ? "text-primary-foreground" : "text-primary",
                          )}
                        />
                        <span
                          className={cn(
                            plan.featured ? "text-primary-foreground/90" : "text-foreground",
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-8 w-full"
                    variant={plan.featured ? "secondary" : "default"}
                    asChild
                  >
                    <Link to="/pricing">{plan.cta}</Link>
                  </Button>
                </div>
              ))}
            </div>

            <p className="mt-10 text-center text-sm text-muted-foreground">
              <Link to="/pricing" className="font-medium text-primary hover:underline">
                Compare all plan details
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to know about getting started with Resto.
              </p>
            </div>

            <Accordion type="single" collapsible className="mt-12">
              {[
                {
                  question: "How long does setup take?",
                  answer:
                    "Most restaurants are up and running within 30 minutes. Import your menu, draw your floor plan, and connect your devices—our onboarding guide walks you through each step.",
                },
                {
                  question: "Can I use Resto on tablets and phones?",
                  answer:
                    "Yes. Resto is fully responsive and works on iPads, Android tablets, and phones, so your staff can take orders and manage tables from anywhere in the restaurant.",
                },
                {
                  question: "Is there a contract or setup fee?",
                  answer:
                    "No. All plans are month-to-month with no setup fees. You can cancel anytime, and the Starter plan is free forever for small operations.",
                },
                {
                  question: "Do you integrate with POS and payment systems?",
                  answer:
                    "Resto integrates with popular POS, payment, and delivery platforms. Enterprise customers can also request custom integrations through our API.",
                },
                {
                  question: "What kind of support do you offer?",
                  answer:
                    "Starter plans include email support. Pro plans get priority chat and email support. Enterprise customers receive a dedicated account manager and 24/7 phone support.",
                },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Contact / Demo Form */}
        <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Book a personalized demo
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Tell us a little about your restaurant and our team will reach out to schedule a
                  15-minute walkthrough.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">15-minute demo</div>
                      <div className="text-sm text-muted-foreground">
                        See Resto in action with your workflow
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Live Q&A</div>
                      <div className="text-sm text-muted-foreground">
                        Ask questions tailored to your team
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">No commitment</div>
                      <div className="text-sm text-muted-foreground">
                        Free trial included after the call
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 rounded-2xl border border-border bg-card p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <span className="text-foreground">hello@resto.app</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <span className="text-foreground">+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span className="text-foreground">123 Market Street, San Francisco, CA</span>
                    </div>
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 py-24 sm:px-6 lg:px-8">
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
                    <a href="https://resto-sigma-three.vercel.app/login" rel="noopener noreferrer">
                      Get Started Free
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                    asChild
                  >
                    <a href="#contact">Book a Demo</a>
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
                  <a href="#faq" className="hover:text-foreground">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-foreground">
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

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormData) => {
    const { error } = await supabase.from("submissions").insert({
      type: "demo",
      name: values.name,
      email: values.email,
      restaurant: values.restaurant,
      phone: values.phone,
      message: values.message,
    });
    if (error) {
      toast.error("We couldn't send your request. Please try again.");
      return;
    }
    reset();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
          Thanks for reaching out!
        </h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          We&apos;ve received your request and will be in touch within 24 hours to schedule your
          demo.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setSubmitted(false)}>
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Anita Sharma" {...register("name")} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@restaurant.com" {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="restaurant">Restaurant name</Label>
          <Input id="restaurant" placeholder="Spice Garden" {...register("restaurant")} />
          {errors.restaurant && (
            <p className="text-xs text-destructive">{errors.restaurant.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" placeholder="+91 98765 43210" {...register("phone")} />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <Label htmlFor="message">What would you like to see?</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Tell us about your restaurant and what you'd like to achieve..."
          {...register("message")}
        />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Book a Demo"}
        {!isSubmitting && <ChevronRight className="ml-1 h-4 w-4" />}
      </Button>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        We respect your privacy and never share your information.
      </p>
    </form>
  );
}

