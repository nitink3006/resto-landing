import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, CheckCircle2, ChevronRight, MessageSquare, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const demoSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  restaurant: z.string().trim().min(2, "Restaurant name is required").max(100),
  phone: z.string().trim().min(6, "Please enter a valid phone number").max(30),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(1000),
});

type DemoFormData = z.infer<typeof demoSchema>;

const DEMO_HIGHLIGHTS = [
  {
    icon: Calendar,
    title: "15-minute live walkthrough",
    description: "See QR ordering, Socket.IO KDS, GST POS, and Z-Reports tailored to your outlets.",
  },
  {
    icon: MessageSquare,
    title: "Workflow & migration Q&A",
    description: "Map your existing menu, tables, thermal printers, and Razorpay setup.",
  },
  {
    icon: ShieldCheck,
    title: "Zero upfront commitment",
    description: "No card required — launch a trial when your team is ready.",
  },
] as const;

export function ContactDemoSection() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormData>({
    resolver: zodResolver(demoSchema),
  });

  const onSubmit = async (values: DemoFormData) => {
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

    toast.success("Demo request received — we'll be in touch soon.");
    reset();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-gold-primary/15 bg-emerald-deep px-5 py-24 text-ink-light sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-primary">
            Personalized Walkthrough
          </span>
          <h2 className="section-h2 mt-3 font-serif text-ink-light">
            Book a live demo for <span className="italic text-gold-bright">your dining room.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-light-muted sm:text-base">
            Running multiple branches, high-volume dinner service, or a custom white-label rollout?
            Share a few details and our hospitality team will schedule a focused walkthrough.
          </p>

          <div className="mt-10 space-y-6">
            {DEMO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-primary/30 bg-emerald-midnight text-gold-bright">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-ink-light">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-light-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="luxury-glass-card flex min-h-[420px] flex-col items-center justify-center rounded-2xl p-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-primary/40 bg-brand-action/40 text-gold-bright">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-medium text-ink-light">
                Request received
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-light-muted">
                Thank you for reaching out. Our team has logged your demo inquiry and will follow up
                shortly to confirm a time.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-7 inline-flex items-center justify-center rounded-lg border border-gold-primary/30 bg-emerald-midnight px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-gold-bright"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="luxury-glass-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="demo-name" className="font-mono text-xs text-ink-light-muted">
                    Full Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    placeholder="Anita Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-lg border border-gold-primary/25 bg-emerald-deep/90 px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 transition-colors focus:border-gold-bright focus:outline-none"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-amber-300" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-email" className="font-mono text-xs text-ink-light-muted">
                    Work Email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    placeholder="you@restaurant.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-lg border border-gold-primary/25 bg-emerald-deep/90 px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 transition-colors focus:border-gold-bright focus:outline-none"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-amber-300" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="demo-restaurant"
                    className="font-mono text-xs text-ink-light-muted"
                  >
                    Restaurant / Brand
                  </label>
                  <input
                    id="demo-restaurant"
                    type="text"
                    placeholder="Atelier Bistro"
                    aria-invalid={Boolean(errors.restaurant)}
                    className="w-full rounded-lg border border-gold-primary/25 bg-emerald-deep/90 px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 transition-colors focus:border-gold-bright focus:outline-none"
                    {...register("restaurant")}
                  />
                  {errors.restaurant && (
                    <p className="text-xs text-amber-300" role="alert">
                      {errors.restaurant.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-phone" className="font-mono text-xs text-ink-light-muted">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full rounded-lg border border-gold-primary/25 bg-emerald-deep/90 px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 transition-colors focus:border-gold-bright focus:outline-none"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="text-xs text-amber-300" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                <label htmlFor="demo-message" className="font-mono text-xs text-ink-light-muted">
                  Outlets &amp; Goals
                </label>
                <textarea
                  id="demo-message"
                  rows={4}
                  placeholder="Share how many outlets you run and what you'd like to streamline..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-lg border border-gold-primary/25 bg-emerald-deep/90 px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 transition-colors focus:border-gold-bright focus:outline-none"
                  {...register("message")}
                />
                {errors.message && (
                  <p className="text-xs text-amber-300" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="magnetic-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gold-primary/30 bg-brand-action px-6 py-3.5 text-sm font-medium text-ink-light transition-colors hover:bg-brand-action-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{isSubmitting ? "Submitting request..." : "Request Live Demo"}</span>
                {!isSubmitting && <ChevronRight className="h-4 w-4 text-gold-bright" />}
              </button>

              <p className="mt-4 text-center font-mono text-[11px] text-ink-light-muted/80">
                Your details are used solely to schedule your RestoOS walkthrough.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

