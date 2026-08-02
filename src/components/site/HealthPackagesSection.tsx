import { Check } from "lucide-react";

import { PlaceholderNote } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

/** Sample structure only — replace with the hospital's real packages and pricing. */
export const samplePackages = [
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

export function HealthPackagesSection() {
  return (
    <div>
      <div className="max-w-3xl">
        <PlaceholderNote>
          <strong className="font-semibold text-foreground">Awaiting from the hospital:</strong> final
          package names, inclusions and pricing. The three cards below are sample templates — send the
          real list and it drops straight in.
        </PlaceholderNote>
      </div>

      <ul className="mt-8 grid gap-5 lg:grid-cols-3">
        {samplePackages.map((pkg) => (
          <li
            key={pkg.title}
            className="flex flex-col rounded-lg border border-dashed border-border bg-card p-6"
          >
            <h3 className="text-xl text-foreground">{pkg.title}</h3>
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
    </div>
  );
}
