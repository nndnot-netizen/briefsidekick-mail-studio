import { Link } from "@tanstack/react-router";

export function Logo({ footer = false }: { footer?: boolean }) {
  const size = footer ? 32 : 28;
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Briefsight home">
      <img src="/brand/briefsight-logo-v2.png" alt="" width={size} height={size} className="shrink-0 rounded-sm object-contain" />
      <span className="text-[15px] font-semibold tracking-tight">Briefsight</span>
    </Link>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-border/70 bg-background/75 py-2 pl-5 pr-2 shadow-sm backdrop-blur-xl">
        <Logo />
        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="/#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="/#privacy" className="transition-colors hover:text-foreground">Privacy</a>
          <Link to="/security" className="transition-colors hover:text-foreground">Security</Link>
        </div>
        <a href="/#waitlist" className="rounded-full bg-navy px-4 py-2 text-sm font-medium text-navy-foreground transition-opacity hover:opacity-90">
          Join the waitlist
        </a>
      </nav>
      <div className="mx-auto mt-2 flex w-fit items-center gap-6 rounded-full border border-border/70 bg-background/75 px-5 py-1.5 text-[13px] text-muted-foreground shadow-sm backdrop-blur-xl md:hidden">
        <a href="/#features" className="hover:text-foreground">Features</a>
        <a href="/#privacy" className="hover:text-foreground">Privacy</a>
        <Link to="/security" className="hover:text-foreground">Security</Link>
      </div>
    </header>
  );
}

const cols: { title: string; links: { label: string; to: string }[] }[] = [
  { title: "Product", links: [{ label: "Features", to: "/#features" }, { label: "Security", to: "/security" }, { label: "AI Transparency", to: "/ai-transparency" }] },
  { title: "Privacy", links: [{ label: "Privacy Policy", to: "/privacy" }, { label: "Google Data Use", to: "/google-data-use" }, { label: "Data Management", to: "/data-management" }, { label: "Delete Account", to: "/delete-account" }] },
  { title: "Company", links: [{ label: "About", to: "/about" }, { label: "Terms of Service", to: "/terms" }, { label: "Support", to: "/support" }, { label: "Contact", to: "/support" }] },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo footer />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A mobile email assistant for Gmail. Local briefings, search, conversations and editable drafts.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.to} className={`transition-colors hover:text-primary ${l.label === "Delete Account" || l.label === "Privacy Policy" ? "font-medium text-foreground" : "text-foreground/80"}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl border-t border-border px-6 py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Briefsight · briefsight.app</div>
    </footer>
  );
}
