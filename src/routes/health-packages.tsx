import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageHeader, PlaceholderNote } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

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

/** Sample structure only — replace with the hospital's real packages and pricing. */
const samplePackages = [
  {
    title: "Basic Health Check",
    audience: "A yearly baseline for adults",
    price: "Price to be confirmed",
    inclusions: [
      "Complete blood picture",
      "Blood sugar (fasting)",
      "Urine routine",
      "Blood pressure & BMI",
      "Physician consultation",
    ],
  },
  {
    title: "Comprehensive Health Check",
    audience: "For adults above 40",
    price: "Price to be confirmed",
    inclusions: [
      "Everything in Basic",
      "Lipid profile",
      "Liver & kidney function",
      "Thyroid profile",
      "ECG & chest X-ray",
      "Physician consultation",
    ],
  },
  {
    title: "Cardiac Health Check",
    audience: "For heart-risk screening",
    price: "Price to be confirmed",
    inclusions: [
      "ECG & 2D Echo",
      "Treadmill test",
      "Lipid profile",
      "Blood sugar & HbA1c",
      "Cardiologist consultation",
    ],
  },
];

function HealthPackages() {
  return (
    <>
      <PageHeader
        eyebrow="Health packages"
        title="Preventive check-ups"
        description="A regular check-up is the cheapest treatment there is. Our package list is being finalised — the structure below shows how it will be presented."
      />

      <section className="section-shell py-16">
        <div className="max-w-3xl">
          <PlaceholderNote>
            <strong className="font-semibold text-foreground">Awaiting from the hospital:</strong>{" "}
            final package names, inclusions and pricing. The three cards below are sample templates
            — send the real list and it drops straight in.
          </PlaceholderNote>
        </div>

        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {samplePackages.map((pkg) => (
            <li key={pkg.title} className="flex flex-col rounded-lg border border-dashed border-border bg-card p-6">
              <h2 className="text-xl text-foreground">{pkg.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{pkg.audience}</p>
              <p className="mt-4 font-serif text-lg font-semibold text-primary">{pkg.price}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <WhatsAppButton
                size="sm"
                className="mt-6 w-full"
                label="Enquire about this package"
                message={`Hi, I'd like to know more about the ${pkg.title} package.`}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
