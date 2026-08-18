import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Stethoscope, Activity, FlaskConical, MapPin, Phone, Mail } from "lucide-react";

import heroCare from "@/assets/hospital/operation-theatre-new.jpg.asset.json";
import exterior from "@/assets/hospital/rooms-corridor.jpg.asset.json";
import { site, directionsHref } from "@/data/site";
import { departments } from "@/data/departments";
import { doctors } from "@/data/doctors";
import { SectionHeading } from "@/components/site/Section";
import { WhatsAppButton, CallButton } from "@/components/site/WhatsAppButton";
import { DoctorCard } from "@/components/site/DoctorCard";
import { TestimonialSlider } from "@/components/site/TestimonialSlider";
import { MapEmbed } from "@/components/site/MapEmbed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rakshitha Hospital, Dilsukhnagar | Multi-Specialty Hospital, Hyderabad" },
      {
        name: "description",
        content:
          "Multi-specialty hospital in Chaitanyapuri, Dilsukhnagar since 2012 — 23 departments, 38+ consultants, 24×7 trauma & emergency centre and an on-site diagnostic centre.",
      },
      { property: "og:title", content: "Rakshitha Hospital, Dilsukhnagar | Multi-Specialty Hospital, Hyderabad" },
      {
        property: "og:description",
        content:
          "Multi-specialty hospital in Chaitanyapuri, Dilsukhnagar since 2012 — 23 departments, 38+ consultants, 24×7 trauma & emergency centre and an on-site diagnostic centre.",
      },
    ],
  }),
  component: Home,
});

const trust = [
  { label: `Caring for patients since ${site.established}`, value: "14+ years" },
  { label: "Departments & specialties", value: `${departments.length}` },
  { label: "Consultants & surgeons", value: `${site.stats.doctors}+` },
  { label: "Trauma & Emergency Centre", value: "24×7" },
];

const whyUs = [
  {
    icon: Stethoscope,
    title: "Multi-specialty under one roof",
    text: "From general medicine to neurosurgery, most conditions can be diagnosed and treated here — without sending you across the city.",
  },
  {
    icon: ShieldCheck,
    title: "Experienced consultants",
    text: "A team of 38+ qualified doctors and surgeons, many with super-specialty training, who explain things in plain language.",
  },
  {
    icon: Activity,
    title: "24×7 emergency & trauma",
    text: "An emergency team on duty every hour of every day for accidents, chest pain, breathlessness and sudden illness.",
  },
  {
    icon: FlaskConical,
    title: "Diagnostics on site",
    text: "Laboratory, X-ray, ultrasound, ECG and 2D Echo in the same building, so reports reach your doctor quickly.",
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
              A multi-specialty hospital caring for families across Hyderabad — with{" "}
              {departments.length} departments, {site.stats.doctors}+ consultants, an on-site
              diagnostic centre and an emergency team on duty around the clock.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" />
              <CallButton className="min-h-13 px-6 text-base" label={`Call ${site.phones.enquiries.display}`} />
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={heroCare.url}
              alt="Modern operation theatre at Rakshitha Hospital with surgical lights, monitors and advanced equipment"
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
            src={exterior.url}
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
          <SectionHeading
            eyebrow="Patient voices"
            title="What families say about us"
            description="In their own words — experiences shared by patients and families treated at Rakshitha Hospital."
          />
          <div className="mt-8">
            <TestimonialSlider />
          </div>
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
                  <a href={site.phones.enquiries.href} className="font-semibold hover:underline">
                    {site.phones.enquiries.display}
                  </a>
                  <span className="text-sm text-muted-foreground">{site.phones.enquiries.label}</span>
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
