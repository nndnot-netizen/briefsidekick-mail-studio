import { Smartphone } from "lucide-react";

// These are availability links, not official store download badges. No listing
// is live yet. Keep the waitlist destination until actual store URLs exist.
function Availability({ platform, status }: { platform: string; status: string }) {
  return (
    <a href="/#waitlist" aria-label={`Briefsight for ${platform}: ${status}. Join the waitlist.`}
      className="inline-flex h-11 w-[148px] items-center justify-center gap-2 rounded-lg bg-navy px-3 text-left text-navy-foreground shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
      <Smartphone className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="leading-tight">
        <span className="block text-[10px] opacity-80">{status}</span>
        <span className="block text-sm font-semibold">{platform}</span>
      </span>
    </a>
  );
}

export function StoreBadges() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Availability platform="Android" status="Coming soon" />
        <Availability platform="iPhone" status="Planned" />
      </div>
      <p className="text-xs text-muted-foreground">Android first · iPhone planned</p>
    </div>
  );
}
