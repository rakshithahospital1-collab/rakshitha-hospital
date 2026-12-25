import { Check } from "lucide-react";

import { WhatsAppButton } from "@/components/site/WhatsAppButton";

const healthPro = {
  title: "Health Pro",
  audience: "Health check-up",
  price: "₹999",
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
            <p className="font-serif text-3xl font-semibold text-primary">{healthPro.price}</p>
          </div>
        </div>
        <p className="mt-4 text-sm font-semibold text-foreground">Includes:</p>
        <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {healthPro.inclusions.map((item) => (
            <li key={item} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <WhatsAppButton
          className="mt-6"
          label="Book Health Pro"
          message="Hi, I'd like to book the Health Pro check-up (₹999)."
        />
      </div>

    </div>
  );
}
