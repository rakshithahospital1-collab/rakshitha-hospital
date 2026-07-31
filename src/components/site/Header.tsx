import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="hidden border-b border-border bg-primary text-primary-foreground md:block">
        <div className="section-shell flex items-center justify-between py-1.5 text-sm">
          <p>Open 24×7 for emergencies · Dilsukhnagar, Hyderabad</p>
          <a href={site.phones.enquiries.href} className="inline-flex items-center gap-2 font-semibold hover:underline">
            <Phone className="size-4" aria-hidden="true" />
            {site.phones.enquiries.display}
          </a>
        </div>
      </div>

      <div className="section-shell flex items-center justify-between gap-4 py-3">
        <Logo />

        <div className="flex items-center gap-2">
          <WhatsAppButton size="sm" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <Menu className="size-6" aria-hidden="true" style={{ display: "none" }} /> : null}
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav aria-label="Main" className="hidden border-t border-border lg:block">
        <ul className="section-shell flex flex-wrap items-center gap-x-1 py-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "text-primary bg-secondary" }}
                className="inline-flex min-h-11 items-center rounded-md px-3 text-[15px] font-medium text-foreground/85 transition-colors hover:bg-secondary hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open ? (
        <nav aria-label="Mobile" className="border-t border-border bg-card lg:hidden">
          <ul className="section-shell flex flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: link.to === "/" }}
                  activeProps={{ className: "text-primary" }}
                  className="flex min-h-12 items-center border-b border-border/60 text-[17px] font-medium text-foreground/90"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <WhatsAppButton className="w-full" />
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
