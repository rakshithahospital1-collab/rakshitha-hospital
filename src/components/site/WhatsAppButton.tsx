import { site, whatsappLink, bookingMessage } from "@/data/site";
import { cn } from "@/lib/utils";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.83c2.16 0 4.19.84 5.71 2.37a8.03 8.03 0 0 1 2.37 5.71c0 4.46-3.63 8.08-8.08 8.08a8.2 8.2 0 0 1-4.13-1.13l-.3-.18-3.11.82.83-3.04-.19-.31a8.07 8.07 0 0 1-1.24-4.3c0-4.46 3.63-8.08 8.14-8.08Zm-2.5 4.2c-.23 0-.6.09-.92.43-.32.35-1.02 1-1.02 2.43s1.05 2.82 1.19 3.02c.14.19 2.02 3.23 4.98 4.4 2.46.97 2.96.78 3.5.73.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.27.17-1.39-.07-.12-.26-.19-.55-.33-.29-.15-1.72-.85-1.99-.94-.26-.1-.46-.15-.65.14-.19.29-.74.94-.91 1.13-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.63-1.58-.87-2.15-.19-.46-.39-.47-.55-.48h-.5Z" />
    </svg>
  );
}

export function WhatsAppButton({
  message = bookingMessage,
  label = "Book Appointment",
  className,
  size = "default",
}: {
  message?: string;
  label?: string;
  className?: string;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        size === "sm" && "min-h-10 px-3.5 text-sm",
        size === "default" && "px-5 text-[15px]",
        size === "lg" && "min-h-13 px-7 text-base",
        className,
      )}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

export function CallButton({
  className,
  label = "Call Now",
  href = site.phones.enquiries.href,
}: {
  className?: string;
  label?: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary/25 bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:bg-secondary",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(bookingMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book an appointment on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105 md:hidden"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

export { WhatsAppIcon };
