import { createFileRoute, Link } from "@tanstack/react-router";

import { departments } from "@/data/departments";
import { doctors } from "@/data/doctors";
import { PageHeader } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/departments")({
  head: () => ({
    meta: [
      { title: "Departments & Specialties | Rakshitha Hospital, Dilsukhnagar" },
      {
        name: "description",
        content:
          "Departments at Rakshitha Hospital, Dilsukhnagar — cardiology, orthopaedics, gynaecology, neurosurgery, oncology, paediatrics, trauma & emergency and more.",
      },
      { property: "og:title", content: "Departments & Specialties | Rakshitha Hospital" },
      {
        property: "og:description",
        content:
          "Multi-specialty departments under one roof in Dilsukhnagar, Hyderabad, with plain-language descriptions of what each one treats.",
      },
    ],
  }),
  component: Departments,
});

function Departments() {
  return (
    <>
      <PageHeader
        eyebrow="Departments"
        title="Specialties under one roof"
        description="Each department below lists what it treats in plain language, along with a link to the consultants who practise there."
      />

      <section className="section-shell py-16">
        <ol className="grid gap-5 md:grid-cols-2">
          {departments.map((d, index) => {
            const count = d.doctorGroup
              ? doctors.filter((doc) => doc.department === d.doctorGroup).length
              : 0;
            return (
              <li
                key={d.slug}
                id={d.slug}
                className="scroll-mt-32 rounded-lg border border-border bg-card p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl text-foreground">
                    <span className="mr-2 font-sans text-sm font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {d.name}
                  </h2>
                  {count > 0 ? (
                    <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-primary-dark">
                      {count} {count === 1 ? "doctor" : "doctors"}
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-muted-foreground">{d.description}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {d.doctorGroup ? (
                    <Link
                      to="/doctors"
                      search={{ dept: d.doctorGroup }}
                      className="inline-flex min-h-11 items-center rounded-md border border-primary/25 bg-card px-4 text-sm font-semibold text-primary hover:bg-secondary"
                    >
                      View doctors
                    </Link>
                  ) : null}
                  <WhatsAppButton
                    size="sm"
                    label="Book Appointment"
                    message={`Hi, I'd like to book an appointment in the ${d.name} department.`}
                  />
                </div>
              </li>
            );
          })}
        </ol>

      </section>
    </>
  );
}
