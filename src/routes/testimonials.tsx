import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";

import { PageHeader, PlaceholderNote } from "@/components/site/Section";
import { TestimonialSlider, testimonials } from "@/components/site/TestimonialSlider";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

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
        <TestimonialSlider count={6} />

        {testimonials.length === 0 ? (
          <div className="mt-10 max-w-3xl">
            <PlaceholderNote>
              <strong className="font-semibold text-foreground">Awaiting from the hospital:</strong>{" "}
              patient testimonials and Google reviews with consent. Each one needs a name, a short
              quote and, optionally, a photo — the slider above fills in automatically.
            </PlaceholderNote>
          </div>
        ) : null}

        <div className="mt-12 flex flex-col items-start gap-4 rounded-lg border border-border bg-secondary/50 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Star className="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-lg text-foreground">Reviews on Google</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Our Google Business listing link will be added here so you can read and leave
                reviews directly.
              </p>
            </div>
          </div>
          <span className="rounded-md border border-dashed border-border bg-card px-4 py-2.5 text-sm text-muted-foreground">
            Google listing link pending
          </span>
        </div>

        <div className="mt-10">
          <h2 className="text-xl text-foreground">Treated with us recently?</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            We would be glad to hear about your experience — send us a message and let us know
            whether we may publish it.
          </p>
          <WhatsAppButton
            className="mt-5"
            label="Share your experience"
            message="Hi, I'd like to share my experience at Rakshitha Hospital."
          />
        </div>
      </section>
    </>
  );
}
