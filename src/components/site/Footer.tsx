import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { footerLinks, site, directionsHref } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/80">
            A multi-specialty hospital in Dilsukhnagar, Hyderabad, caring for families across the
            city since {site.established}.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-primary-foreground">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-primary-foreground">Reach us</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                {site.address.line1}, {site.address.line2}, {site.address.region} –{" "}
                {site.address.postalCode}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span className="flex flex-col">
                <a href={site.phones.enquiries.href} className="hover:underline">
                  {site.phones.enquiries.display} (enquiries)
                </a>
                <a href={site.phones.appointments.href} className="hover:underline">
                  {site.phones.appointments.display} (appointments)
                </a>
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>Emergency & Trauma Centre open 24 hours, all days</span>
            </li>
          </ul>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center rounded-md border border-primary-foreground/35 px-4 text-sm font-semibold hover:bg-primary-foreground/10"
          >
            Get Directions
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="section-shell flex flex-col gap-2 py-5 text-sm text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Information on this site is for general guidance and not a substitute for consultation.</p>
        </div>
      </div>
    </footer>
  );
}
