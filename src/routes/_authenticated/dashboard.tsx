import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  CalendarClock,
  ChefHat,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  Phone,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Resto" },
      {
        name: "description",
        content: "Review contact messages and demo bookings from your Resto landing page.",
      },
      { property: "og:title", content: "Dashboard — Resto" },
      {
        property: "og:description",
        content: "Review contact messages and demo bookings in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

type Submission = {
  id: string;
  type: string;
  name: string;
  email: string;
  restaurant: string | null;
  phone: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<"all" | "contact" | "demo">("all");

  const { data: submissions = [], isLoading } = useQuery({
    queryKey: ["submissions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("submissions")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Submission[];
    },
  });

  const toggleStatus = useMutation({
    mutationFn: async (row: Submission) => {
      const next = row.status === "new" ? "handled" : "new";
      const { error } = await supabase
        .from("submissions")
        .update({ status: next })
        .eq("id", row.id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["submissions"] }),
    onError: (e: Error) => toast.error(e.message),
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  }

  const visible = submissions.filter((s) => filter === "all" || s.type === filter);
  const stats = [
    { label: "Total requests", value: submissions.length, icon: Inbox },
    {
      label: "Demo bookings",
      value: submissions.filter((s) => s.type === "demo").length,
      icon: CalendarClock,
    },
    {
      label: "Contact messages",
      value: submissions.filter((s) => s.type === "contact").length,
      icon: Mail,
    },
    {
      label: "Awaiting reply",
      value: submissions.filter((s) => s.status === "new").length,
      icon: Utensils,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat className="h-5 w-5" />
            </div>
            <span className="truncate font-display text-lg font-bold tracking-tight text-foreground">
              Resto dashboard
            </span>
          </Link>
          <Button variant="outline" size="sm" onClick={signOut} className="shrink-0">
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Incoming requests
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every contact message and demo booking from your website lands here.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate text-xs font-medium">{label}</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-foreground">{value}</p>
            </div>
          ))}
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="demo">Demos</TabsTrigger>
            <TabsTrigger value="contact">Messages</TabsTrigger>
          </TabsList>
        </Tabs>

        {isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading requests…
          </div>
        ) : visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-10 text-center">
            <p className="text-sm text-muted-foreground">
              Nothing here yet. Submissions from the website will appear automatically.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {visible.map((s) => (
              <li key={s.id} className="rounded-xl border border-border bg-card p-4 sm:p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate font-semibold text-foreground">{s.name}</span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-medium",
                          s.type === "demo"
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary text-secondary-foreground",
                        )}
                      >
                        {s.type === "demo" ? "Demo booking" : "Message"}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-medium",
                          s.status === "new"
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {s.status === "new" ? "New" : "Handled"}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 shrink-0" /> {s.email}
                      </span>
                      {s.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 shrink-0" /> {s.phone}
                        </span>
                      )}
                      {s.restaurant && (
                        <span className="inline-flex items-center gap-1">
                          <Utensils className="h-3.5 w-3.5 shrink-0" /> {s.restaurant}
                        </span>
                      )}
                    </div>
                    {s.message && (
                      <p className="mt-3 whitespace-pre-line text-sm text-foreground">
                        {s.message}
                      </p>
                    )}
                    <p className="mt-3 text-xs text-muted-foreground">
                      {new Date(s.created_at).toLocaleString()}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                    onClick={() => toggleStatus.mutate(s)}
                  >
                    {s.status === "new" ? "Mark handled" : "Reopen"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
