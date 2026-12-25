import { Star } from "lucide-react";

import { site } from "@/data/site";

const googleReviewsHref = `https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`;

export function GoogleReviewsLink() {
  return (
    <div className="flex flex-col items-start gap-4 rounded-lg border border-border bg-secondary/50 p-7 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Star className="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <h3 className="text-lg text-foreground">Reviews on Google</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            You can read public reviews of the hospital on Google Maps.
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
  );
}
