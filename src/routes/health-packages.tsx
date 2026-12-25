import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/Section";
import { HealthPackagesSection } from "@/components/site/HealthPackagesSection";

export const Route = createFileRoute("/health-packages")({
  head: () => ({
    meta: [
      { title: "Health Check-up Packages | Rakshitha Hospital, Dilsukhnagar" },
      {
        name: "description",
        content:
          "Health check-up packages at Rakshitha Hospital, Dilsukhnagar, with the tests included and the price of each.",
      },
      { property: "og:title", content: "Health Check-up Packages | Rakshitha Hospital" },
      {
        property: "og:description",
        content:
          "Check-up packages with the tests included and the price of each.",
      },
    ],
  }),
  component: HealthPackages,
});

function HealthPackages() {
  return (
    <>
      <PageHeader
        eyebrow="Health packages"
        title="Health check-ups"
        description="Check-up packages with the tests included and the price of each."
      />

      <section className="section-shell py-16">
        <HealthPackagesSection />
      </section>
    </>
  );
}
