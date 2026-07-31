import { site, mapEmbedSrc } from "@/data/site";

export function MapEmbed({ className }: { className?: string }) {
  return (
    <div className={className}>
      <iframe
        title={`Map showing the location of ${site.name} in Dilsukhnagar, Hyderabad`}
        src={mapEmbedSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-70 w-full rounded-lg border border-border"
      />
    </div>
  );
}
