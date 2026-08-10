import { createFileRoute } from "@tanstack/react-router";
import {
  Ambulance,
  Activity,
  FlaskConical,
  Pill,
  Droplets,
  Scissors,
  HeartPulse,
  Accessibility,
} from "lucide-react";

import diagnostics from "@/assets/hospital/lab-reception.jpg.asset.json";
import { facilities } from "@/data/facilities";
import { PageHeader, SectionHeading, PlaceholderNote } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { HealthPackagesSection } from "@/components/site/HealthPackagesSection";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Hospital Facilities | Rakshitha Hospital, Dilsukhnagar" },
      {
        name: "description",
        content:
          "Facilities at Rakshitha Hospital, Dilsukhnagar — 24×7 trauma & emergency centre, in-house diagnostic centre, physiotherapy and rehabilitation.",
      },
      { property: "og:title", content: "Hospital Facilities | Rakshitha Hospital" },
      {
        property: "og:description",
        content:
          "24×7 emergency care, on-site laboratory and imaging, and physiotherapy at our Dilsukhnagar hospital.",
      },
    ],
  }),
  component: Facilities,
});

const icons = {
  emergency: Activity,
  diagnostics: FlaskConical,
  physio: Accessibility,
  pharmacy: Pill,
  ambulance: Ambulance,
  bloodbank: Droplets,
  ot: Scissors,
  icu: HeartPulse,
} as const;

function Facilities() {
  return (
    <>
      <PageHeader
        eyebrow="Facilities"
        title="Support services around your treatment"
        description="Everything below sits inside the same building, so tests, therapy and emergency care stay in one place."
      />

      <section className="section-shell py-16">
        <Tabs defaultValue="facilities">
          <TabsList className="h-auto flex-wrap gap-1 p-1">
            <TabsTrigger value="facilities" className="min-h-10 px-4 text-[15px]">
              Facilities & Services
            </TabsTrigger>
            <TabsTrigger value="packages" className="min-h-10 px-4 text-[15px]">
              Health Packages
            </TabsTrigger>
          </TabsList>

          <TabsContent value="facilities" className="mt-8">
            <h2 className="sr-only">Facilities and services</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map((f) => {
                const Icon = icons[f.icon];
                return (
                  <li
                    key={f.name}
                    className={cn(
                      "flex flex-col rounded-lg border bg-card p-6",
                      f.pending ? "border-dashed border-border" : "border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-md",
                        f.pending
                          ? "bg-secondary text-muted-foreground"
                          : "bg-accent-soft text-primary-dark",
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg text-foreground">{f.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
                    {f.pending ? (
                      <span className="mt-4 w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                        Details pending
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 max-w-3xl">
              <PlaceholderNote>
                <strong className="font-semibold text-foreground">Awaiting from the hospital:</strong>{" "}
                the confirmed facilities list — ambulance coverage, pharmacy timings, blood bank
                arrangement, number of operation theatres and ICU beds. The five dashed cards above are
                reserved for those, so nothing needs rebuilding.
              </PlaceholderNote>
            </div>

            <div className="mt-14 grid items-center gap-10 rounded-lg border border-border bg-secondary/40 p-6 lg:grid-cols-2 lg:p-10">
              <img
                src={diagnostics.url}
                alt="A technician working with analysers in the diagnostic laboratory"
                width={1600}
                height={900}
                loading="lazy"
                className="aspect-video w-full rounded-lg border border-border object-cover"
              />
              <div>
                <SectionHeading
                  eyebrow="Diagnostic centre"
                  title="Tests and reports without the extra trip"
                  description="Laboratory investigations, X-ray, ultrasound, ECG and 2D Echo are done in-house. CT and MRI scans are arranged through trusted partner centres nearby."
                />
                <WhatsAppButton
                  className="mt-7"
                  label="Ask about a test"
                  message="Hi, I'd like to ask about a diagnostic test."
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="packages" className="mt-8">
            <h2 className="text-2xl text-foreground">Preventive health check-up packages</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              A regular check-up is the cheapest treatment there is. Our package list is being
              finalised — the structure below shows how it will be presented.
            </p>
            <div className="mt-8">
              <HealthPackagesSection />
            </div>
          </TabsContent>
        </Tabs>
      </section>

    </>
  );
}
