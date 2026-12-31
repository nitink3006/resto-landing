import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout } from "@/components/resto/LegalPageLayout";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { title: "Cancellation & Refund Policy — RestoOS" },
      {
        name: "description",
        content:
          "How cancellations, renewals, failed charges, and refund requests work for RestoOS subscriptions.",
      },
    ],
  }),
  component: RefundsPage,
});

function RefundsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal · Refunds"
      title="Cancellation & Refund Policy"
      summary="Clear rules for free trials, plan changes, monthly subscription cancellations, duplicate charges, and refund requests."
      lastUpdated="December 31, 2026"
      sections={[
        {
          id: "free-trials",
          heading: "Free Trials",
          body: (
            <p>
              No credit card is required to begin a RestoOS trial. If you choose not to convert to a
              paid plan at the end of your trial period, you will not be billed.
            </p>
          ),
        },
        {
          id: "cancellation",
          heading: "Cancelling Your Subscription",
          body: (
            <p>
              You may cancel your monthly Basic, Pro, or Enterprise subscription at any time before
              the next billing renewal date. Your outlet retains full access through the end of the
              current paid billing cycle, and no further renewals will be charged.
            </p>
          ),
        },
        {
          id: "eligible-refunds",
          heading: "Eligible Refunds",
          body: (
            <>
              <p>
                Duplicate payments, erroneous charges, or billing incidents caused by a verified
                platform error are refunded in full to the original payment method.
              </p>
              <p>
                Partial-month prorated refunds are generally not issued after a billing cycle begins,
                except where required by applicable law or agreed during Enterprise onboarding.
              </p>
            </>
          ),
        },
        {
          id: "diner-payments",
          heading: "Guest Order Payments",
          body: (
            <p>
              Food and beverage payments collected from diners via a restaurant&apos;s connected
              Razorpay account settle directly between the diner and the restaurant. Guests seeking
              order refunds should contact the respective restaurant outlet directly.
            </p>
          ),
        },
        {
          id: "processing-timeline",
          heading: "Processing Timeline",
          body: (
            <p>
              Approved subscription refunds are initiated within 3 business days and typically
              reflect on the original UPI, card, or bank statement within 5–7 business days
              depending on the issuing bank.
            </p>
          ),
        },
      ]}
    />
  );
}

