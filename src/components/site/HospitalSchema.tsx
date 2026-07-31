import { site } from "@/data/site";
import { departments } from "@/data/departments";

const schema = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  name: site.name,
  slogan: site.tagline,
  foundingDate: String(site.established),
  url: "https://rakshithahospital.com/",
  email: site.email,
  telephone: "+91-40-2414-4446",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 17.3687, longitude: 78.5247 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  medicalSpecialty: departments.map((d) => d.name),
  availableService: departments.map((d) => ({
    "@type": "MedicalProcedure",
    name: d.name,
    description: d.description,
  })),
};

export function HospitalSchema() {
  return (
    <script
      type="application/ld+json"
      // Static, project-authored JSON-LD — no user input involved.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
