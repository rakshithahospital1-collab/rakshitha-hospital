import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/Section";
import { GallerySection } from "@/components/site/GallerySection";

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

function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A look around the hospital"
        description="Photographs of the building, wards, theatres, equipment and the people who look after you."
      />

      <section className="section-shell py-12">
        <GallerySection />
      </section>
    </>
  );
}
