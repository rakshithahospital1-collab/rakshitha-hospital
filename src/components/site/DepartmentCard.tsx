import { Link } from "@tanstack/react-router";
import type { Department } from "@/data/departments";

export function DepartmentCard({ department }: { department: Department }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-card p-5">
      <h3 className="text-lg leading-snug text-foreground">{department.name}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{department.description}</p>
      {department.doctorGroup ? (
        <Link
          to="/doctors"
          search={{ dept: department.doctorGroup }}
          className="mt-4 inline-flex w-fit min-h-9 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          See doctors in {department.name} →
        </Link>
      ) : null}
    </article>
  );
}
