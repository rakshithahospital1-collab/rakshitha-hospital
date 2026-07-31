import { createFileRoute } from "@tanstack/react-router";

import { PageHeader, PlaceholderNote } from "@/components/site/Section";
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

/** Post slots — replace with real articles as the hospital publishes them. */
const upcomingTopics = [
  "Living well with diabetes: five habits that actually help",
  "Chest pain — when is it an emergency?",
  "Your child's vaccination schedule, explained simply",
  "Knee pain after 50: what you can do before surgery",
  "Preparing for your first pregnancy check-up",
  "Monsoon fevers: dengue, typhoid or something else?",
];

function Blog() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Health tips from our doctors"
        description="Short, practical articles on staying well and knowing when to see a doctor."
      />

      <section className="section-shell py-12">
        <div className="max-w-3xl">
          <PlaceholderNote>
            No articles have been published yet. The listing template below is ready — each post
            takes a thumbnail, title, date and short excerpt.
          </PlaceholderNote>
        </div>

        <h2 className="mt-10 text-xl text-foreground">Coming soon</h2>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingTopics.map((topic) => (
            <li
              key={topic}
              className="flex flex-col overflow-hidden rounded-lg border border-dashed border-border bg-card"
            >
              <div className="flex aspect-video items-center justify-center bg-secondary text-sm text-muted-foreground">
                Thumbnail
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                  Article pending
                </p>
                <h3 className="mt-2 text-lg leading-snug text-foreground">{topic}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  A short excerpt will appear here once this article is written.
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12">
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
