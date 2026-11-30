import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/InfoPage";
export const Route = createFileRoute("/faqs")({
  component: () => (
    <InfoPage
      eyebrow="Common questions"
      title="FAQs"
      intro="Quick answers about ready-to-wear, custom production and delivery."
      sections={[
        {
          title: "Can I customise a lookbook design?",
          body: "The lookbook and showroom offer design inspiration, not ready-to-wear stock. Share a reference in your custom brief so we can confirm fabric, fit, decoration, price and timing.",
        },
        {
          title: "How long does custom production take?",
          body: "Most custom work takes 5–14 working days depending on complexity and quantity. We confirm timing before your deposit. Delivery time is additional.",
        },
        {
          title: "Do you deliver nationwide?",
          body: "Yes. Ready-to-wear and completed custom orders can be delivered across Nigeria.",
        },
        {
          title: "How quickly will you reply?",
          body: "Custom briefs and support enquiries are normally answered within 24 hours.",
        },
      ]}
    />
  ),
});
