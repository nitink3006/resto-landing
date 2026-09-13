import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChefHat, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Plan = {
  id: string;
  slug: string;
  name: string;
  price_monthly: number;
  currency: string;
  description: string;
  features: string[];
  is_featured: boolean;
  sort_order: number;
};

const plansQuery = queryOptions({
  queryKey: ["plans"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("plans")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data as Plan[];
  },
});

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing plans — Resto" },
      {
        name: "description",
        content:
          "Simple Resto pricing: start free, upgrade to Pro for full analytics, or scale to Business for multi-location groups.",
      },
      { property: "og:title", content: "Pricing plans — Resto" },
      {
        property: "og:description",
        content: "Free, Pro and Business plans for restaurants of every size.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(plansQuery),
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-4 text-center">
      <p className="text-sm text-muted-foreground">
        We couldn&apos;t load the plans right now. Please refresh the page.
      </p>
    </div>
  ),
  component: PricingPage,
});

function formatPrice(plan: Plan) {
  const symbol = plan.currency === "INR" ? "₹" : "$";
  return plan.price_monthly === 0 ? "Free" : `${symbol}${plan.price_monthly.toLocaleString()}`;
}

function PricingPage() {
  const { data: plans } = useSuspenseQuery(plansQuery);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-foreground">
              Resto
            </span>
          </Link>
          <Button asChild size="sm" variant="outline" className="shrink-0">
            <Link to="/login">Log in</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            <Sparkles className="h-3.5 w-3.5" /> 14-day free trial on every paid plan
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Pricing that grows with your kitchen
          </h1>
          <p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
            Start free, upgrade when you need deeper analytics, and scale to multiple locations
            without switching tools.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-start">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-card p-6 transition-all duration-300 sm:p-8",
                plan.is_featured
                  ? "border-primary shadow-lg lg:-mt-4 lg:pb-10"
                  : "border-border hover:border-primary/40 hover:shadow-md",
              )}
            >
              {plan.is_featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h2 className="font-display text-xl font-bold text-foreground">{plan.name}</h2>
              <p className="mt-2 min-h-10 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-bold tracking-tight text-foreground">
                  {formatPrice(plan)}
                </span>
                {plan.price_monthly > 0 && (
                  <span className="pb-1 text-sm text-muted-foreground">/month</span>
                )}
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-8 w-full"
                variant={plan.is_featured ? "default" : "outline"}
              >
                <Link to="/login">
                  {plan.price_monthly === 0 ? "Get started free" : "Start free trial"}
                </Link>
              </Button>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Questions about a custom setup?{" "}
          <Link to="/" hash="contact" className="font-medium text-primary hover:underline">
            Talk to our team
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
