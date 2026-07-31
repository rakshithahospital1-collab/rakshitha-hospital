import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, Target, Eye, Award } from "lucide-react";

import reception from "@/assets/reception.jpg";
import team from "@/assets/team.jpg";
import { site } from "@/data/site";
import { PageHeader, SectionHeading, PlaceholderNote } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Rakshitha Hospital | Multi-Specialty Care Since 2012" },
      {
        name: "description",
        content:
          "Our story since 2012, along with the mission, vision and values that guide care at Rakshitha Hospital, Dilsukhnagar, Hyderabad.",
      },
      { property: "og:title", content: "About Rakshitha Hospital" },
      {
        property: "og:description",
        content:
          "A multi-specialty hospital in Dilsukhnagar caring for Hyderabad families since 2012.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    icon: HeartHandshake,
    title: "Compassion first",
    text: "Every patient is somebody's parent, child or partner. We treat people the way we would want our own family treated.",
  },
  {
    icon: Target,
    title: "Honest advice",
    text: "We recommend only the tests and treatments you actually need, and we say so when something can wait.",
  },
  {
    icon: Eye,
    title: "Clear communication",
    text: "Diagnoses and costs explained in plain language, in the language you are most comfortable with.",
  },
  {
    icon: Award,
    title: "Clinical quality",
    text: "Qualified specialists, careful protocols and continuous review of how we look after our patients.",
  },
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Friend for your health, since 2012"
        description={`${site.name} has been part of the Dilsukhnagar neighbourhood for more than a decade — a multi-specialty hospital built around accessible, unhurried, everyday care.`}
      />

      <section className="section-shell grid items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Our history" title="A neighbourhood hospital that grew with its patients" />
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              Rakshitha Hospital opened its doors in {site.established} in Chaitanyapuri,
              Dilsukhnagar, with a simple aim: families shouldn't have to travel across Hyderabad
              for reliable specialist care.
            </p>
            <p>
              What began as a small general-practice and surgical setup has grown into a
              multi-specialty hospital with {site.stats.departments} departments,{" "}
              {site.stats.doctors}+ consultants and surgeons, an on-site diagnostic centre and a
              trauma and emergency team on duty 24 hours a day.
            </p>
            <p>
              Through all of it, the promise in our name has stayed the same — to be a friend for
              your health, at every stage of life.
            </p>
          </div>
        </div>
        <img
          src={reception}
          alt="The reception and waiting area at Rakshitha Hospital"
          width={1600}
          height={900}
          loading="lazy"
          className="aspect-video w-full rounded-lg border border-border object-cover"
        />
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="section-shell grid gap-8 py-16 md:grid-cols-2">
          <article className="rounded-lg border border-border bg-card p-7">
            <h2 className="text-2xl text-primary">Our mission</h2>
            <p className="mt-3 text-muted-foreground">
              To provide dependable, affordable multi-specialty healthcare close to where our
              patients live — with honest diagnosis, careful treatment and the time to answer
              every question a family has.
            </p>
          </article>
          <article className="rounded-lg border border-border bg-card p-7">
            <h2 className="text-2xl text-primary">Our vision</h2>
            <p className="mt-3 text-muted-foreground">
              To be the hospital that families in and around Dilsukhnagar turn to first and trust
              completely — recognised for clinical quality, transparency and genuine kindness.
            </p>
          </article>
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionHeading eyebrow="Our values" title="What guides us every day" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {values.map((v) => (
            <article key={v.title} className="flex gap-4 rounded-lg border border-border bg-card p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent-soft text-primary-dark">
                <v.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg text-foreground">{v.title}</h3>
                <p className="mt-1 text-muted-foreground">{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="section-shell py-16">
          <SectionHeading
            eyebrow="Accreditations"
            title="Registrations & accreditations"
            description="Certification badges and registration numbers will be published here once the hospital shares them."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["NABH", "ISO", "Government registration"].map((label) => (
              <div
                key={label}
                className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-border bg-card text-sm text-muted-foreground"
              >
                {label} — pending
              </div>
            ))}
          </div>
          <div className="mt-6 max-w-2xl">
            <PlaceholderNote>
              Awaiting NABH / ISO / government registration details from the hospital. Send the
              certificate images and registration numbers and they will slot straight into these
              three cards.
            </PlaceholderNote>
          </div>
        </div>
      </section>

      <section className="section-shell grid items-center gap-10 py-16 lg:grid-cols-2">
        <img
          src={team}
          alt="Doctors and nursing staff of Rakshitha Hospital together in a corridor"
          width={1600}
          height={900}
          loading="lazy"
          className="aspect-video w-full rounded-lg border border-border object-cover"
        />
        <div>
          <SectionHeading
            eyebrow="Our team"
            title="Behind every treatment, a team that stays with you"
            description="Consultants, resident doctors, nurses, technicians and support staff working as one, day and night."
          />
          <WhatsAppButton className="mt-7" label="Talk to us on WhatsApp" />
        </div>
      </section>
    </>
  );
}
