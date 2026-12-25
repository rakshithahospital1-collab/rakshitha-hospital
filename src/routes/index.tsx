import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Stethoscope, Activity, FlaskConical, MapPin, Phone, Mail } from "lucide-react";

import heroCare from "@/assets/hospital/operation-theatre-new.jpg";
import exterior from "@/assets/hospital/rooms-corridor.jpg";
import { site, directionsHref } from "@/data/site";
import { departments } from "@/data/departments";
import { doctors } from "@/data/doctors";
import { SectionHeading } from "@/components/site/Section";
import { WhatsAppButton, CallButton } from "@/components/site/WhatsAppButton";
import { DoctorCard } from "@/components/site/DoctorCard";
import { MapEmbed } from "@/components/site/MapEmbed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rakshitha Hospital, Dilsukhnagar | Multi-Specialty Hospital, Hyderabad" },
      {
        name: "description",
        content:
          "Multi-specialty hospital in Chaitanyapuri, Dilsukhnagar since 2012, with an on-site diagnostic centre and a 24-hour emergency and trauma centre.",
      },
      { property: "og:title", content: "Rakshitha Hospital, Dilsukhnagar | Multi-Specialty Hospital, Hyderabad" },
      {
        property: "og:description",
        content:
          "Multi-specialty hospital in Chaitanyapuri, Dilsukhnagar since 2012, with an on-site diagnostic centre and a 24-hour emergency and trauma centre.",
      },
    ],
  }),
  component: Home,
});

const trust = [
  { label: "Caring for patients in Dilsukhnagar", value: `Since ${site.established}` },
  { label: "Departments", value: `${departments.length}` },
  { label: "Consultants", value: `${doctors.length}` },
  { label: "Emergency and trauma", value: "24×7" },
];

const whyUs = [
  {
    icon: Stethoscope,
    title: "Departments under one roof",
    text: `${departments.length} departments, from general medicine to neurosurgery, in one building.`,
  },
  {
    icon: ShieldCheck,
    title: "Consultants",
    text: `${doctors.length} consultants; each doctor's qualifications are listed on Our Doctors.`,
  },
  {
    icon: Activity,
    title: "24×7 emergency & trauma",
    text: "A duty doctor and team in casualty at all hours.",
  },
  {
    icon: FlaskConical,
    title: "Diagnostics on site",
    text: "Laboratory, X-ray, ultrasound, ECG and 2D Echo in the building; CT and MRI through partner centres.",
  },
];

function Home() {
  const featuredDoctors = [
    "Dr. Srinivas Reddy",
    "Dr. I. Anupama",
    "Dr. Sunil P",
    "Dr. K. R. Venu Gopal Reddy",
    "Dr. Praneeth Reddy",
    "Dr. Jayavardhan",
  ]
    .map((name) => doctors.find((d) => d.name === name))
    .filter((d): d is (typeof doctors)[number] => Boolean(d));

  return (
    <>
      <section className="border-b border-border bg-secondary/50">
        <div className="section-shell grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-primary-dark">
              Established {site.established} · Dilsukhnagar, Hyderabad
            </p>
            <h1 className="mt-5 text-3xl text-foreground sm:text-4xl lg:text-5xl">
              {site.name}
              <span className="mt-2 block font-sans text-xl font-normal text-primary sm:text-2xl">
                {site.tagline}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-muted-foreground">
              A multi-specialty hospital in Chaitanyapuri, Dilsukhnagar, since {site.established}, with{" "}
              {departments.length} departments, {doctors.length} consultants, an on-site diagnostic
              centre and a 24-hour emergency and trauma centre.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" />
              <CallButton className="min-h-13 px-6 text-base" label={`Call ${site.phones.main.display}`} />
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={heroCare}
              alt="Operation theatre at Rakshitha Hospital"
              width={1600}
              height={912}
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-label="Why patients trust us" className="border-b border-border bg-primary text-primary-foreground">
        <div className="section-shell grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((item) => (
            <div key={item.label}>
              <p className="font-serif text-3xl font-semibold">{item.value}</p>
              <p className="mt-1 text-sm text-primary-foreground/80">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionHeading
          eyebrow="Specialties"
          title="Departments across every stage of care"
          description="Plain-language descriptions of what each department treats, so you know where to start."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {departments.slice(0, 12).map((d) => (
            <li key={d.slug}>
              <Link
                to="/departments"
                hash={d.slug}
                className="flex min-h-16 items-center gap-3 rounded-lg border border-border bg-card p-4 text-[15px] font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-secondary/60"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent-soft text-primary-dark">
                  <Stethoscope className="size-4.5" aria-hidden="true" />
                </span>
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/departments"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary-dark"
        >
          View all {departments.length} departments
        </Link>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="section-shell py-16">
          <SectionHeading
            eyebrow="Our doctors"
            title="Meet a few of our consultants"
            description="Photographs are being added as the hospital shares them. Qualifications listed are as provided by the hospital."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
          <Link
            to="/doctors"
            search={{ dept: undefined }}
            className="mt-8 inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary-dark"
          >
            See our doctors
          </Link>
        </div>
      </section>

      <section className="section-shell py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why choose us" title="Care that stays close to home" />
            <ul className="mt-8 space-y-6">
              {whyUs.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent-soft text-primary-dark">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg text-foreground">{item.title}</h3>
                    <p className="mt-1 text-muted-foreground">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={exterior}
            alt="Inpatient room corridor and admission desk at Rakshitha Hospital"
            width={1600}
            height={900}
            loading="lazy"
            className="aspect-video w-full rounded-lg border border-border object-cover"
          />
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="section-shell py-16">
          <SectionHeading eyebrow="Plan your visit" title="Before your visit" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            <li className="rounded-lg border border-border bg-card p-5">
              <h3 className="text-lg text-foreground">OP timings</h3>
              <p className="mt-1 text-muted-foreground">
                OP timings vary by department. Call{" "}
                <a href={site.phones.main.href} className="font-semibold text-primary hover:underline">
                  {site.phones.main.display}
                </a>{" "}
                to confirm before you come.
              </p>
            </li>
            <li className="rounded-lg border border-border bg-card p-5">
              <h3 className="text-lg text-foreground">What to bring</h3>
              <p className="mt-1 text-muted-foreground">
                Previous prescriptions, reports and a photo ID.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-shell py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Visit us" title="Find us in Chaitanyapuri, Dilsukhnagar" />
            <ul className="mt-6 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{site.addressOneLine}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex flex-col">
                  <a href={site.phones.main.href} className="font-semibold hover:underline">
                    {site.phones.main.display}
                  </a>
                  <span className="text-sm text-muted-foreground">{site.phones.main.label}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppButton />
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-md border border-primary/25 bg-card px-5 text-[15px] font-semibold text-primary hover:bg-secondary"
              >
                Get Directions
              </a>
            </div>
          </div>
          <MapEmbed className="h-full" />
        </div>
      </section>
    </>
  );
}
