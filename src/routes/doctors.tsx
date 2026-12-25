import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { doctors, doctorDepartments } from "@/data/doctors";
import { PageHeader } from "@/components/site/Section";
import { DoctorCard } from "@/components/site/DoctorCard";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type DoctorSearch = { dept: string | undefined };

export const Route = createFileRoute("/doctors")({
  validateSearch: (search: Record<string, unknown>): DoctorSearch => ({
    dept: typeof search["dept"] === "string" ? search["dept"] : undefined,
  }),

  head: () => ({
    meta: [
      { title: "Our Doctors | Consultants & Surgeons at Rakshitha Hospital" },
      {
        name: "description",
        content:
          "Consultants at Rakshitha Hospital, Dilsukhnagar, with qualifications and department — filter by specialty and book an appointment on WhatsApp.",
      },
      { property: "og:title", content: "Our Doctors | Rakshitha Hospital" },
      {
        property: "og:description",
        content:
          "Consultants at Rakshitha Hospital, Dilsukhnagar, Hyderabad, with qualifications and department.",
      },
    ],
  }),
  component: Doctors,
});

function Doctors() {
  const { dept } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter(
      (d) =>
        (!dept || d.department === dept) &&
        (!q || d.name.toLowerCase().includes(q) || d.qualification.toLowerCase().includes(q)),
    );
  }, [dept, query]);

  const setDept = (value?: string) =>
    navigate({ search: { dept: value }, resetScroll: false });

  return (
    <>
      <PageHeader
        eyebrow="Our doctors"
        title="Find the right consultant"
        description="Filter by department or search by name. Photographs are being added as the hospital shares them."
      />

      <section className="section-shell py-12">
        <div className="flex flex-col gap-5">
          <label className="relative block max-w-sm">
            <span className="sr-only">Search doctors by name or qualification</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or qualification"
              className="h-12 pl-10 text-base"
            />
          </label>

          <div>
            <h2 className="sr-only">Filter by department</h2>
            <ul className="flex flex-wrap gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => setDept(undefined)}
                  aria-pressed={!dept}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors",
                    !dept
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-secondary",
                  )}
                >
                  All departments ({doctors.length})
                </button>
              </li>
              {doctorDepartments.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => setDept(name)}
                    aria-pressed={dept === name}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors",
                      dept === name
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:bg-secondary",
                    )}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted-foreground" role="status">
          Showing {filtered.length} of {doctors.length} doctors
          {dept ? ` in ${dept}` : ""}.
        </p>

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-lg border border-dashed border-border bg-secondary/50 p-8 text-center text-muted-foreground">
            No doctors match that search. Try a different name or clear the department filter.
          </p>
        )}
      </section>
    </>
  );
}
