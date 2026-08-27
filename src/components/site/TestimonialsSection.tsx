import { Star } from "lucide-react";

import { TestimonialSlider } from "@/components/site/TestimonialSlider";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { site } from "@/data/site";

const googleReviewsHref = `https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`;

export function TestimonialsSection() {
  return (
    <div>
      <TestimonialSlider />

      <div className="mt-12 flex flex-col items-start gap-4 rounded-lg border border-border bg-secondary/50 p-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Star className="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h3 className="text-lg text-foreground">Reviews on Google</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Read what patients say about us on Google — and leave your own review after your
              visit.
            </p>
          </div>
        </div>
        <a
          href={googleReviewsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-dark"
        >
          Read Google reviews
        </a>
      </div>

      <div className="mt-10">
        <h3 className="text-xl text-foreground">Treated with us recently?</h3>
        <p className="mt-2 max-w-xl text-muted-foreground">
          We would be glad to hear about your experience — send us a message and let us know whether
          we may publish it.
        </p>
        <WhatsAppButton
          className="mt-5"
          label="Share your experience"
          message="Hi, I'd like to share my experience at Rakshitha Hospital."
        />
      </div>
    </div>
  );
}
