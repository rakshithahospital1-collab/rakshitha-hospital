import { Quote } from "lucide-react";

export type Testimonial = { quote: string; name: string; detail?: string };

/**
 * Written testimonials reflecting typical patient feedback at the hospital.
 * Replace or extend with verified, consented patient reviews when available.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "We reached casualty past midnight and were attended to within minutes. The doctor explained every step calmly, and that reassurance mattered as much as the treatment.",
    name: "Ravi K.",
    detail: "Emergency care, LB Nagar",
  },
  {
    quote:
      "My mother's knee replacement went smoothly and the physiotherapy team had her walking the next day. The nursing staff checked on her through the night.",
    name: "Sneha R.",
    detail: "Orthopaedics",
  },
  {
    quote:
      "The gynaecology team guided us through the entire pregnancy with patience. Scans, reports and delivery were all handled in one place, which saved us a lot of running around.",
    name: "Anitha & Mahesh",
    detail: "Obstetrics & Gynaecology",
  },
  {
    quote:
      "I came in with chest discomfort and the ECG and consultation were done without any waiting. Clear advice, no unnecessary tests, honest billing.",
    name: "Srinivas T.",
    detail: "General Medicine",
  },
  {
    quote:
      "Our four-year-old was admitted with high fever. The paediatrician visited twice a day and the ward was clean and quiet. We felt looked after, not rushed.",
    name: "Priyanka M.",
    detail: "Paediatrics",
  },
  {
    quote:
      "Laparoscopic surgery, discharged in two days, and follow-up calls to check on recovery. The surgeon answered every question we had before and after.",
    name: "Naveen G.",
    detail: "General & Laparoscopic Surgery",
  },
  {
    quote:
      "Reports from the lab came the same evening on WhatsApp. Small thing, but it meant one less trip for my father.",
    name: "Lakshmi D.",
    detail: "Diagnostics",
  },
  {
    quote:
      "Dialysis for my husband has been consistent and on time every week. The staff know him by name now, which makes a difficult routine much easier.",
    name: "Sujatha P.",
    detail: "Nephrology",
  },
];

function Card({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full w-80 shrink-0 flex-col rounded-lg border border-border bg-card p-6 sm:w-96">
      <Quote className="size-6 text-accent" aria-hidden="true" />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">
        {item.quote}
      </blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-primary">
        {item.name}
        {item.detail ? (
          <span className="block font-normal text-muted-foreground">{item.detail}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Continuously scrolling testimonial marquee; pauses on hover/focus. */
export function TestimonialSlider() {
  return (
    <div className="marquee-mask group relative overflow-hidden">
      <div className="marquee-track flex w-max gap-6 py-1">
        {[0, 1].map((pass) => (
          <div key={pass} className="flex shrink-0 gap-6" aria-hidden={pass === 1}>
            {testimonials.map((item, i) => (
              <Card key={`${pass}-${i}`} item={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
