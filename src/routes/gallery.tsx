import { createFileRoute } from "@tanstack/react-router";

import exterior from "@/assets/exterior.jpg";
import reception from "@/assets/reception.jpg";
import ward from "@/assets/ward.jpg";
import ot from "@/assets/ot.jpg";
import team from "@/assets/team.jpg";
import diagnostics from "@/assets/diagnostics.jpg";
import { PageHeader, PlaceholderNote } from "@/components/site/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Photo Gallery | Rakshitha Hospital, Dilsukhnagar" },
      {
        name: "description",
        content:
          "Photos of Rakshitha Hospital, Dilsukhnagar — building exteriors, reception and wards, operation theatres, equipment and our team.",
      },
      { property: "og:title", content: "Photo Gallery | Rakshitha Hospital" },
      {
        property: "og:description",
        content: "A look inside our Dilsukhnagar hospital — wards, theatres, diagnostics and team.",
      },
    ],
  }),
  component: Gallery,
});

/** Placeholder photography — replace `src` with the hospital's real photos at 16:9. */
const categories = [
  {
    id: "exteriors",
    label: "Exteriors",
    photos: [
      { src: exterior, alt: "Front view of the Rakshitha Hospital building" },
      { src: exterior, alt: "Rakshitha Hospital entrance from the street" },
      { src: exterior, alt: "Side view of the hospital building" },
    ],
  },
  {
    id: "interiors",
    label: "Interiors",
    photos: [
      { src: reception, alt: "Reception and waiting area" },
      { src: ward, alt: "Inpatient ward room with two beds" },
      { src: reception, alt: "Corridor leading to consultation rooms" },
    ],
  },
  {
    id: "ot-equipment",
    label: "OT & Equipment",
    photos: [
      { src: ot, alt: "Operation theatre with surgical lights and monitors" },
      { src: diagnostics, alt: "Diagnostic laboratory analysers" },
      { src: ot, alt: "Surgical equipment inside the operation theatre" },
    ],
  },
  {
    id: "team",
    label: "Team",
    photos: [
      { src: team, alt: "Doctors and nursing staff of Rakshitha Hospital" },
      { src: team, alt: "Nursing team on the ward floor" },
      { src: team, alt: "Consultants at the hospital" },
    ],
  },
];

function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A look around the hospital"
        description="Photographs of the building, wards, theatres, equipment and the people who look after you."
      />

      <section className="section-shell py-12">
        <div className="max-w-3xl">
          <PlaceholderNote>
            These are placeholder photographs. The hospital's real photos of the building, wards,
            operation theatre and equipment will replace them in the same 16:9 frames — no layout
            changes needed.
          </PlaceholderNote>
        </div>

        <Tabs defaultValue="exteriors" className="mt-8">
          <TabsList className="h-auto flex-wrap gap-1 p-1">
            {categories.map((c) => (
              <TabsTrigger key={c.id} value={c.id} className="min-h-10 px-4 text-[15px]">
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((c) => (
            <TabsContent key={c.id} value={c.id} className="mt-6">
              <h2 className="sr-only">{c.label}</h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.photos.map((photo, i) => (
                  <li key={`${c.id}-${i}`} className="overflow-hidden rounded-lg border border-border bg-card">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={1600}
                      height={900}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </>
  );
}
