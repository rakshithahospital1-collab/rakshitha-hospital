import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import logoLight from "@/assets/rakshitha-logo-light.png.asset.json";
import logoDark from "@/assets/rakshitha-logo-dark.png.asset.json";

/**
 * Official Rakshitha Hospital wordmark.
 *
 * Two artworks ship: the indigo wordmark for light surfaces and a white
 * wordmark (brand cross untouched) for dark surfaces. Both are rendered and the
 * correct one is revealed with CSS, so the swap happens with no JS and no flash.
 *
 * - default: follows the site colour scheme (`.dark` on <html>)
 * - `inverted`: the surface is always dark (footer), so always use the light artwork
 */
export function Logo({
  className,
  inverted = false,
  showTagline = true,
}: {
  className?: string;
  inverted?: boolean;
  showTagline?: boolean;
}) {
  const imgBase = "h-11 w-auto sm:h-12";

  return (
    <Link to="/" className={cn("group flex flex-col items-start gap-1.5", className)}>
      {inverted ? (
        <img
          src={logoDark.url}
          alt={`${site.name} logo`}
          width={811}
          height={220}
          className={imgBase}
        />
      ) : (
        <>
          <img
            src={logoLight.url}
            alt={`${site.name} logo`}
            width={811}
            height={220}
            className={cn(imgBase, "block dark:hidden")}
          />
          <img
            src={logoDark.url}
            alt=""
            aria-hidden="true"
            width={811}
            height={220}
            className={cn(imgBase, "hidden dark:block")}
          />
        </>
      )}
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
