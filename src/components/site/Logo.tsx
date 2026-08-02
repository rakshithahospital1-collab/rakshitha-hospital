import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Text wordmark placeholder until the client's high-res logo file arrives. */
export function Logo({
  className,
  inverted = false,
  showTagline = true,
}: {
  className?: string;
  inverted?: boolean;
  showTagline?: boolean;
}) {
  return (
    <Link to="/" className={cn("group flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md font-serif text-lg font-semibold",
          inverted ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground",
        )}
        aria-hidden="true"
      >
        R
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-serif text-lg font-semibold",
            inverted ? "text-primary-foreground" : "text-primary",
          )}
        >
          {site.name}
        </span>
        {showTagline ? (
          <span
            className={cn(
              "block text-xs",
              inverted ? "text-primary-foreground/75" : "text-muted-foreground",
            )}
          >
            {site.tagline}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
