import appStoreBadge from "@/assets/app-store-badge.svg.asset.json";
import playStoreBadge from "@/assets/google-play-badge.svg.asset.json";

// Official store badge artwork (Apple 135x40, Google Play 180x53.3 — both 148px
// wide at 44px tall, so the pair reads even). Listings are not live yet, so both
// point at the availability section and the caption says "coming soon". Swap the
// two URL constants for real store links the day the listings go live.
const APP_STORE_URL = "#waitlist";
const PLAY_STORE_URL = "#waitlist";

function Badge({
  href,
  src,
  alt,
  label,
}: {
  href: string;
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex rounded-lg shadow-[0_2px_10px_-2px_color-mix(in_oklab,var(--foreground)_28%,transparent)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_color-mix(in_oklab,var(--foreground)_38%,transparent)]"
    >
      <img
        src={src}
        alt={alt}
        width={148}
        height={44}
        draggable={false}
        className="h-11 w-[148px] select-none rounded-lg"
      />
    </a>
  );
}

export function StoreBadges() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Badge
          href={APP_STORE_URL}
          src={appStoreBadge.url}
          alt="Download on the App Store"
          label="Briefsight on the App Store — coming soon"
        />
        <Badge
          href={PLAY_STORE_URL}
          src={playStoreBadge.url}
          alt="Get it on Google Play"
          label="Briefsight on Google Play — coming soon"
        />
      </div>
      <p className="text-xs text-muted-foreground">Coming soon for iPhone and Android</p>
    </div>
  );
}
