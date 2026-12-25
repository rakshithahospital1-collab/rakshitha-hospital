import { Link } from "@tanstack/react-router";
import type { Doctor } from "@/data/doctors";
import { doctorPhotos } from "@/data/doctor-photos";
import { WhatsAppButton } from "./WhatsAppButton";

function DoctorAvatar({ name }: { name: string }) {
  const photo = doctorPhotos[name];
  if (!photo) return null;

  return (
    <img
      src={photo}
      alt={`Portrait of ${name}`}
      loading="lazy"
      className="aspect-4/5 w-full object-cover object-top"
    />
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <DoctorAvatar name={doctor.name} />


      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg leading-snug text-foreground">{doctor.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{doctor.qualification}</p>
        {doctor.registration ? (
          <p className="mt-1 text-xs text-muted-foreground">Registration: {doctor.registration}</p>
        ) : null}
        {doctor.opTimings ? (
          <p className="mt-1 text-xs text-muted-foreground">OP: {doctor.opTimings}</p>
        ) : null}
        <Link
          to="/doctors"
          search={{ dept: doctor.department }}
          className="mt-2 inline-flex w-fit rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-primary-dark"
        >
          {doctor.department}
        </Link>
        <WhatsAppButton
          size="sm"
          className="mt-4 w-full"
          label="Book Appointment"
          message={`Hi, I'd like to book an appointment with ${doctor.name}.`}
        />
      </div>
    </article>
  );
}
