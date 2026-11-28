import type { ReactNode } from "react";
import { Nav, Footer } from "./Chrome";

export function DocPage({ eyebrow, title, intro, children, final }: { eyebrow: string; title: string; intro: string; children?: ReactNode; final?: boolean }) {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="mx-auto max-w-2xl px-6 pb-24 pt-40">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>
        <div className="mt-12 space-y-6 text-[15px] leading-7">{children}</div>
        {!final && <p className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">The full text of this page is being finalised and will be published here.</p>}
      </main>
      <Footer />
    </div>
  );
}
