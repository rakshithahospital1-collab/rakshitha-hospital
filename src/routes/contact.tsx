import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

import { site, directionsHref, whatsappLink } from "@/data/site";
import { departments } from "@/data/departments";
import { PageHeader, SectionHeading, PlaceholderNote } from "@/components/site/Section";
import { WhatsAppButton, CallButton } from "@/components/site/WhatsAppButton";
import { MapEmbed } from "@/components/site/MapEmbed";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { GallerySection } from "@/components/site/GallerySection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Appointments | Rakshitha Hospital, Dilsukhnagar" },
      {
        name: "description",
        content:
          "Rakshitha Hospital, Chaitanyapuri, Dilsukhnagar, Hyderabad – 500060. Enquiries 040-2414 4446, appointments on WhatsApp 93935 84446.",
      },
      { property: "og:title", content: "Contact Rakshitha Hospital, Dilsukhnagar" },
      {
        property: "og:description",
        content:
          "Address, phone numbers, map and appointment booking for Rakshitha Hospital in Dilsukhnagar, Hyderabad.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [message, setMessage] = useState("");

  const composed = [
    "Hi, I'd like to enquire about an appointment.",
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    department && `Preferred department: ${department}`,
    message && `Message: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="We're here, day and night"
        description="Call us, message us on WhatsApp, or send an enquiry — whichever is easiest for you."
      />

      <section className="section-shell grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading title="Hospital address & phone numbers" />
          <ul className="mt-6 space-y-5">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-foreground">Address</p>
                <p className="text-muted-foreground">{site.addressOneLine}</p>
              </div>
            </li>
            {Object.values(site.phones).map((p) => (
              <li key={p.display} className="flex gap-3">
                <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">{p.label}</p>
                  <a href={p.href} className="text-primary underline-offset-4 hover:underline">
                    {p.display}
                  </a>
                </div>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-foreground">Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-foreground">Timings</p>
                <p className="text-muted-foreground">
                  Trauma & Emergency Centre open 24 hours, all days. Outpatient consultation timings
                  vary by department — please call or message to confirm.
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton />
            <CallButton label={`Call ${site.phones.enquiries.display}`} />
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-md border border-primary/25 bg-card px-5 text-[15px] font-semibold text-primary hover:bg-secondary"
            >
              Get Directions
            </a>
          </div>

          <div className="mt-8 max-w-xl">
            <PlaceholderNote>
              Please confirm that <strong className="text-foreground">{site.email}</strong> is live
              before launch. The alternate address on the discovery sheet reads
              "Rakshithahospital4446@gamil.com" — "gamil.com" is very likely a typo for "gmail.com".
            </PlaceholderNote>
          </div>
        </div>

        <div>
          <SectionHeading
            title="Send an enquiry"
            description="Fill this in and it opens WhatsApp with your details ready to send to our appointments desk."
          />
          <form
            className="mt-6 space-y-5 rounded-lg border border-border bg-card p-6"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappLink(composed), "_blank", "noopener,noreferrer");
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="name">Your name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                className="h-12 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                autoComplete="tel"
                className="h-12 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Preferred department</Label>
              <select
                id="department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="h-12 w-full rounded-md border border-input bg-background px-3 text-base text-foreground"
              >
                <option value="">Not sure / general enquiry</option>
                {departments.map((d) => (
                  <option key={d.slug} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="text-base"
                placeholder="Tell us briefly what you need help with"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-accent px-5 font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Send on WhatsApp
            </button>
            <p className="text-sm text-muted-foreground">
              Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="text-primary hover:underline">
                {site.email}
              </a>
              .
            </p>
          </form>
        </div>
      </section>

      <section className="section-shell pb-16">
        <h2 className="text-xl text-foreground">Find us on the map</h2>
        <MapEmbed className="mt-5 h-95" />
      </section>

      <section id="testimonials" className="scroll-mt-24 border-y border-border bg-secondary/40">
        <div className="section-shell py-16">
          <SectionHeading
            eyebrow="Testimonials"
            title="In our patients' words"
            description="We only publish reviews that patients have given us permission to share."
          />
          <div className="mt-8">
            <TestimonialsSection />
          </div>
        </div>
      </section>

      <section id="gallery" className="section-shell scroll-mt-24 py-16">
        <SectionHeading
          eyebrow="Gallery"
          title="A look around the hospital"
          description="Photographs of the building, wards, theatres, equipment and the people who look after you."
        />
        <div className="mt-8">
          <GallerySection />
        </div>
      </section>

    </>
  );
}
