import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import logoAsset from "@/assets/rakshitha-logo.png.asset.json";

/** Official Rakshitha Hospital wordmark. On dark backgrounds it sits on a light plate. */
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
    <Link to="/" className={cn("group flex flex-col items-start gap-1.5", className)}>
      <img
        src={logoAsset.url}
        alt={`${site.name} logo`}
        width={485}
        height={149}
        className={cn(
          "h-11 w-auto sm:h-12",
          inverted && "rounded-md bg-primary-foreground px-3 py-1.5",
        )}
      />
      {showTagline ? (
        <span
          className={cn(
            "text-xs",
            inverted ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {site.tagline}
        </span>
      ) : null}
    </Link>
  );
}
