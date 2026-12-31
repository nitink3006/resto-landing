const SECURITY_ITEMS = [
  {
    title: "Encrypted Sessions",
    description:
      "httpOnly JWT + CSRF protection, hashed 30-min reset tokens & in-app password rotation.",
  },
  {
    title: "Razorpay Webhooks",
    description:
      "HMAC-SHA256 signature verification ensuring zero spoofed payment reconciliations.",
  },
  {
    title: "Multi-Tenant Isolation",
    description:
      "Strict role-based access control separating Owner, Manager, Kitchen, and Waiter scopes.",
  },
  {
    title: "Wi-Fi Safe Rate Limits",
    description:
      "Per-table QR rate limiting engineered so shared restaurant Wi-Fi never blocks genuine guests.",
  },
] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      className="scroll-mt-20 border-t border-gold-primary/15 bg-emerald-midnight px-5 py-16 text-ink-light sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_ITEMS.map((item) => (
            <div key={item.title} className="border-l border-gold-primary/30 pl-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-gold-bright">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-ink-light-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
