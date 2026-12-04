// Store artwork is self-hosted so independent Cloudflare deployments do not
// rely on Lovable asset URLs. Neither store listing is currently live.
export function StoreBadges() {
  return (
    <div className="flex flex-col items-center gap-3" aria-label="App availability">
      <p className="text-sm font-medium text-foreground">Coming soon</p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <img
          src="/badges/app-store.svg"
          alt="App Store — coming soon, not yet available to download"
          width={132}
          height={44}
          draggable={false}
          className="h-11 w-auto select-none"
        />
        <img
          src="/badges/google-play.svg"
          alt="Google Play — coming soon, not yet available to download"
          width={148}
          height={44}
          draggable={false}
          className="h-11 w-auto select-none"
        />
      </div>
      <p className="text-xs text-muted-foreground">Android first · iPhone planned</p>
    </div>
  );
}
