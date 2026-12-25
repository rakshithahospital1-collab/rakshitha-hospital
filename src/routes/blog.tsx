import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Health Tips & Hospital News | Rakshitha Hospital Blog" },
      {
        name: "description",
        content:
          "Simple, practical health advice from the doctors at Rakshitha Hospital, Dilsukhnagar — on diabetes, heart health, women's health, child care and more.",
      },
      { property: "og:title", content: "Health Tips & Hospital News | Rakshitha Hospital" },
      {
        property: "og:description",
        content: "Practical health guidance written by our doctors in Dilsukhnagar, Hyderabad.",
      },
    ],
  }),
  component: Blog,
});


function Blog() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Health tips from our doctors"
        description="Short, practical articles on staying well and knowing when to see a doctor."
      />

      <section className="section-shell py-12">
        <div>
          <h2 className="text-xl text-foreground">Have a health question?</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Rather than searching online, message us and we will guide you to the right department.
          </p>
          <WhatsAppButton
            className="mt-5"
            label="Ask a question"
            message="Hi, I have a health question and would like some guidance."
          />
        </div>
      </section>
    </>
  );
}
