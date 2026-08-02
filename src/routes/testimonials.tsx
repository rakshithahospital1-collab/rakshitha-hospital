import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/Section";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Patient Testimonials | Rakshitha Hospital, Dilsukhnagar" },
      {
        name: "description",
        content:
          "What patients and families say about care at Rakshitha Hospital, Dilsukhnagar, Hyderabad. Approved testimonials and Google reviews.",
      },
      { property: "og:title", content: "Patient Testimonials | Rakshitha Hospital" },
      {
        property: "og:description",
        content: "Experiences shared by patients and families treated at our Dilsukhnagar hospital.",
      },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="In our patients' words"
        description="We only publish reviews that patients have given us permission to share."
      />

      <section className="section-shell py-16">
        <TestimonialsSection />
      </section>
    </>
  );
}
