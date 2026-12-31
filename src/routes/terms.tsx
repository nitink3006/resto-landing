import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout } from "@/components/resto/LegalPageLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — RestoOS" },
      {
        name: "description",
        content:
          "Terms governing access to the RestoOS cloud restaurant operating system, subscriptions, and acceptable use.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal · Terms"
      title="Terms of Service"
      summary="These terms govern your use of the RestoOS marketing website, demo requests, and subscription access to the RestoOS hospitality suite."
      lastUpdated="December 31, 2026"
      sections={[
        {
          id: "acceptance",
          heading: "Acceptance of Terms",
          body: (
            <p>
              By accessing or using RestoOS, you agree to these Terms of Service and our Privacy
              Policy. If you accept these terms on behalf of a restaurant group or legal entity, you
              confirm that you have authority to bind that organization.
            </p>
          ),
        },
        {
          id: "subscriptions",
          heading: "Subscriptions & Plan Scope",
          body: (
            <>
              <p>
                RestoOS is offered on monthly plans — Basic (₹999/mo, single outlet), Pro
                (₹2,499/mo, up to 2 outlets), and Enterprise (₹4,999/mo, unlimited outlets and
                white-labeling). Applicable GST may be added at invoicing.
              </p>
              <p>
                Trial accounts allow evaluation without upfront card charges. Paid billing begins
                only once you explicitly activate a subscription.
              </p>
            </>
          ),
        },
        {
          id: "operator-responsibilities",
          heading: "Account & Compliance Responsibilities",
          body: (
            <p>
              Restaurant operators remain responsible for the accuracy of their menu pricing, GSTIN
              registration details, CGST/SGST tax rates, staff role assignments, and guest
              messaging consent for any connected SMS or WhatsApp campaigns.
            </p>
          ),
        },
        {
          id: "acceptable-use",
          heading: "Acceptable Use",
          body: (
            <p>
              You agree not to bypass tenant isolation controls, probe non-public endpoints, spoof
              payment webhook payloads, send unsolicited spam messages, or use the platform in
              violation of applicable law.
            </p>
          ),
        },
        {
          id: "availability",
          heading: "Availability & Liability",
          body: (
            <p>
              We work to maintain reliable real-time service across QR ordering, KDS, and POS
              billing, including planned maintenance windows announced in advance. To the maximum
              extent permitted by law, RestoOS is not liable for indirect or consequential damages,
              including outages caused by third-party networks or payment providers.
            </p>
          ),
        },
      ]}
    />
  );
}

