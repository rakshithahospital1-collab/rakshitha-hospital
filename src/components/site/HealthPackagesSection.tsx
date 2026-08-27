import { Check } from "lucide-react";

import { WhatsAppButton } from "@/components/site/WhatsAppButton";

const healthPro = {
  title: "Health Pro",
  audience: "Full-body preventive check-up",
  price: "₹999",
  mrp: "₹2,999",
  offer: "Limited-period offer",
  inclusions: [
    "CBP (Complete Blood Picture)",
    "HbA1c",
    "Blood Urea",
    "Serum Creatinine",
    "Serum Electrolytes",
    "Liver Function Test",
    "Iron Profile",
    "Lipid Profile",
    "Calcium",
    "ESR",
    "ECG",
  ],
};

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
      <div className="max-w-3xl rounded-lg border border-accent/40 bg-accent-soft p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h3 className="text-2xl text-foreground">{healthPro.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{healthPro.audience}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">
              <span className="line-through">{healthPro.mrp}</span>{" "}
              <span className="font-semibold text-accent">{healthPro.offer}</span>
            </p>
            <p className="font-serif text-3xl font-semibold text-primary">{healthPro.price}</p>
          </div>
        </div>
        <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {healthPro.inclusions.map((item) => (
            <li key={item} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <WhatsAppButton
          className="mt-6"
          label="Book Health Pro at ₹999"
          message="Hi, I'd like to book the Health Pro package (offer price ₹999)."
        />
      </div>

      <h3 className="mt-14 text-xl text-foreground">More check-up packages</h3>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        The packages below are being finalised — message us on WhatsApp for current details and
        pricing.
      </p>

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
