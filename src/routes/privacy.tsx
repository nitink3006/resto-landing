import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout } from "@/components/resto/LegalPageLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — RestoOS" },
      {
        name: "description",
        content:
          "How RestoOS collects, protects, and processes restaurant operator, staff, and demo inquiry data.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      summary="How RestoOS handles account records, restaurant operational data, guest QR interactions, and demo inquiries submitted through this site."
      lastUpdated="December 31, 2026"
      sections={[
        {
          id: "information-we-collect",
          heading: "Information We Collect",
          body: (
            <>
              <p>
                When you request a demo through this website, we collect the contact details you
                provide: name, email address, restaurant name, phone number, and message.
              </p>
              <p>
                For restaurants operating on the RestoOS platform, we process menu catalogs, order
                tickets, GST billing summaries, expense entries, staff roles, and optional guest
                loyalty/CRM records configured by the restaurant operator.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-data",
          heading: "How We Use Information",
          body: (
            <>
              <p>
                Demo request details are used strictly to schedule a walkthrough, respond to product
                questions, and assist with onboarding. We do not sell customer or diner data to
                third-party data brokers.
              </p>
              <p>
                Platform operational data is processed to power live QR ordering, Socket.IO kitchen
                display synchronization, GST invoicing, Day-End Z-Reports, and multi-branch
                reporting.
              </p>
            </>
          ),
        },
        {
          id: "security-measures",
          heading: "Security & Multi-Tenant Isolation",
          body: (
            <p>
              Sessions are protected using encrypted httpOnly authentication cookies, CSRF
              protections, and strict role-based access control separating Owner, Manager, Kitchen,
              and Waiter scopes. Payment callbacks are verified using HMAC-SHA256 webhook
              signatures through Razorpay.
            </p>
          ),
        },
        {
          id: "third-party-processors",
          heading: "Third-Party Service Providers",
          body: (
            <p>
              Depending on the modules a restaurant enables, data may transit trusted subprocessors
              such as payment gateways (Razorpay), image hosting (Cloudinary), database/auth hosting
              (Supabase), and optional SMS or WhatsApp messaging providers configured by the
              restaurant.
            </p>
          ),
        },
        {
          id: "retention-and-rights",
          heading: "Data Retention & Your Rights",
          body: (
            <p>
              You may request access, correction, or deletion of your demo inquiry or account data
              at any time by contacting your designated RestoOS privacy contact. Tax and GST invoice
              records may be retained as required by applicable Indian statutory regulations.
            </p>
          ),
        },
      ]}
    />
  );
}

