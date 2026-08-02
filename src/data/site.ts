export const site = {
  name: "Rakshitha Hospital",
  tagline: "Friend for your health",
  established: 2012,
  address: {
    line1: "H.No: 1-7-93, beside Aiyengar Bakery",
    line2: "Chaitanyapuri, Dilsukhnagar",
    region: "K.V. Rangareddy, Telangana",
    postalCode: "500060",
    country: "IN",
  },
  addressOneLine:
    "H.No: 1-7-93, beside Aiyengar Bakery, Chaitanyapuri, Dilsukhnagar, K.V. Rangareddy, Telangana – 500060",
  phones: {
    enquiries: { label: "Enquiries", display: "040-2414 4446", href: "tel:04024144446" },
    appointments: { label: "Appointments / WhatsApp", display: "93935 84446", href: "tel:+919393584446" },
    additional: { label: "Additional line", display: "70935 84446", href: "tel:+917093584446" },
  },
  email: "admin@rakshithahospital.com",
  whatsappNumber: "919393584446",
  mapsQuery:
    "Rakshitha+Hospital,+1-7-93,+Chaitanyapuri,+Dilsukhnagar,+Hyderabad,+Telangana+500060",
  stats: {
    departments: 23,
    doctors: 38,
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const bookingMessage = "Hi, I'd like to book an appointment";

export const mapEmbedSrc = `https://www.google.com/maps?q=${site.mapsQuery}&output=embed`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${site.mapsQuery}`;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/departments", label: "Departments" },
  { to: "/doctors", label: "Our Doctors" },
  { to: "/facilities", label: "Facilities" },
  { to: "/contact", label: "Contact Us" },
] as const;

export const footerLinks = [
  ...navLinks,
  { to: "/health-packages", label: "Health Packages" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blog" },
] as const;

