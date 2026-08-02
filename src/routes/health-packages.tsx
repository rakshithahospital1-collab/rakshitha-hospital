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
          "Preventive health check-up packages at Rakshitha Hospital, Dilsukhnagar. Package details and pricing are being finalised — enquire on WhatsApp.",
      },
      { property: "og:title", content: "Health Check-up Packages | Rakshitha Hospital" },
      {
        property: "og:description",
        content:
          "Preventive health screening at our Dilsukhnagar hospital. Ask us about current packages and pricing.",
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
        title="Preventive check-ups"
        description="A regular check-up is the cheapest treatment there is. Our package list is being finalised — the structure below shows how it will be presented."
      />

      <section className="section-shell py-16">
        <HealthPackagesSection />
      </section>
    </>
  );
}
