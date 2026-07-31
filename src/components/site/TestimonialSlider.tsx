import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export type Testimonial = { quote: string; name: string; detail?: string };

/**
 * Patient testimonials and Google reviews are pending from the hospital
 * (with patient permission). Add entries to this array and the slider fills in.
 */
export const testimonials: Testimonial[] = [];

function EmptySlot({ index }: { index: number }) {
  return (
    <div className="flex h-full min-h-45 flex-col justify-center rounded-lg border border-dashed border-border bg-secondary/50 p-6 text-center">
      <p className="text-sm text-muted-foreground">
        Patient testimonial {index} will appear here once the hospital shares approved reviews.
      </p>
    </div>
  );
}

function Card({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-lg border border-border bg-card p-6">
      <Quote className="size-6 text-accent" aria-hidden="true" />
      <blockquote className="mt-3 flex-1 text-foreground/90">{item.quote}</blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-primary">
        {item.name}
        {item.detail ? (
          <span className="block font-normal text-muted-foreground">{item.detail}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function TestimonialSlider({ count = 3 }: { count?: number }) {
  const items: Array<Testimonial | null> =
    testimonials.length > 0 ? testimonials : Array.from({ length: count }, () => null);

  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <CarouselContent>
        {items.map((item, i) => (
          <CarouselItem key={i} className="sm:basis-1/2 lg:basis-1/3">
            {item ? <Card item={item} /> : <EmptySlot index={i + 1} />}
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-6 flex justify-end gap-2">
        <CarouselPrevious className="static size-11 translate-y-0" />
        <CarouselNext className="static size-11 translate-y-0" />
      </div>
    </Carousel>
  );
}
