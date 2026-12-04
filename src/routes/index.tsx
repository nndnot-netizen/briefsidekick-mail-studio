import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav, Footer } from "@/components/site/Chrome";
import { WaitlistForm } from "@/components/site/Waitlist";
import { Phone, GenerateScreen, InboxScreen, ChatScreen, WriteScreen } from "@/components/site/Phone";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Briefsight — Your inbox. In perspective." },
      { name: "description", content: "Understand what matters, turn emails into conversations, and spend less time managing your inbox." },
      { property: "og:title", content: "Briefsight — Your inbox. In perspective." },
      { property: "og:description", content: "Understand what matters, turn emails into conversations, and spend less time managing your inbox." },
    ],
    links: [{ rel: "canonical", href: "https://briefsight.app/" }],
  }),
  component: Index,
});

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">{children}</p>;
}

function Feature({ n, eyebrow, title, body, points, phone, flip }: { n: string; eyebrow: string; title: string; body: string; points: string[]; phone: ReactNode; flip?: boolean }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
      <div className={flip ? "md:order-2" : ""}>
        <Eyebrow>{n} — {eyebrow}</Eyebrow>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">{title}</h2>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted-foreground">{body}</p>
        <ul className="mt-8 max-w-md divide-y divide-border border-y border-border">
          {points.map((p) => <li key={p} className="py-3.5 text-[15px]">{p}</li>)}
        </ul>
      </div>
      <div className="flex justify-center">{phone}</div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>

      <section className="mx-auto max-w-6xl px-6 pt-40 text-center md:pt-36">
        <Eyebrow>AI email briefing for Gmail</Eyebrow>
        <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Your inbox.<br /><span className="text-muted-foreground">In perspective.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Briefsight is a mobile email assistant for Gmail. Understand what matters, turn emails into conversations, and spend less time managing your inbox.
        </p>
        <div id="waitlist" className="mt-8 scroll-mt-32"><WaitlistForm /></div>
        <div className="relative mx-auto mt-12 flex h-[520px] max-w-3xl justify-center overflow-hidden md:h-[600px]">
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 sm:-translate-x-[95%] sm:-rotate-3"><Phone title="Generate"><GenerateScreen /></Phone></div>
          <div className="absolute left-1/2 top-14 hidden -translate-x-[8%] rotate-3 sm:block"><Phone title="Chat"><ChatScreen /></Phone></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t from-background to-transparent" />
        </div>
      </section>

      <section id="features" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {[["Generate", "Briefings and actions"], ["Inbox", "Organized and searchable"], ["Chat", "Email as conversations"], ["Write", "Drafts you control"]].map(([t, d], i) => (
            <div key={t} className={`px-6 py-10 ${i > 0 ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} border-border`}>
              <div className="text-xs text-muted-foreground">0{i + 1}</div>
              <div className="mt-2 text-xl font-semibold tracking-tight">{t}</div>
              <div className="mt-1 text-sm text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
        <p className="border-t border-border py-5 text-center text-sm text-muted-foreground">Four experiences. One inbox.</p>
      </section>

      <Feature n="01" eyebrow="Generate" title="Know what needs your attention." body="Generate an on-demand briefing from saved mail, with important requests, dates and links to original messages." points={["Source-linked priority items", "Recognizable deadlines and schedule changes", "On-device processing"]} phone={<Phone title="Generate"><GenerateScreen /></Phone>} />
      <Feature flip n="02" eyebrow="Chat" title="Email that feels like messaging." body="Your existing email correspondence, arranged into calm conversations with the people you write to. Still email underneath — just easier to follow." points={["Correspondence grouped by person", "Conversation context from saved messages", "Draft replies to individual emails"]} phone={<Phone title="Chat"><ChatScreen /></Phone>} />

      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden px-6 py-24 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] opacity-60">Traditional thread</p>
            <div className="mt-6 space-y-3 font-mono text-[12px] leading-relaxed opacity-70">
              <p>Re: Re: Fwd: Q3 review deck</p>
              <p className="border-l border-current/30 pl-3">&gt; On Mon, Maya Chen wrote:<br />&gt; &gt; Attached the final version…<br />&gt; &gt; Best regards, Maya Chen | Senior Director | +1…</p>
              <p className="border-l border-current/30 pl-3">&gt; Sent from my phone</p>
            </div>
          </div>
          <div className="mt-12 md:mt-0">
            <p className="text-xs uppercase tracking-[0.16em] opacity-60">In Briefsight</p>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <span className="self-start rounded-2xl rounded-bl-md bg-navy-foreground/10 px-4 py-2.5">Attached the final Q3 deck.</span>
              <span className="self-end rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground">Thanks — notes tomorrow.</span>
            </div>
          </div>
        </div>
      </section>

      <Feature n="03" eyebrow="Inbox" title="Everything in its place." body="Browse and search saved Gmail messages, filter unread mail, and refresh when you need to." points={["Search saved inbox messages", "All and Unread filters", "Direct Gmail synchronization"]} phone={<Phone title="Inbox"><InboxScreen /></Phone>} />
      <Feature flip n="04" eyebrow="Write" title="Find the right words, faster." body="Create a draft from your instructions, start a reply, or extract key sentences from a selected email. Review and edit drafts yourself; Briefsight does not send email." points={["Describe — local writing templates", "Reply — source-based draft starters", "Summarise — key sentences from an email"]} phone={<Phone title="Write"><WriteScreen /></Phone>} />

      <section id="privacy" className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <Eyebrow>Privacy & control</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.03em] md:text-5xl">Your email. Your control.</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[["Direct Gmail access", "Connect directly to the Gmail account you choose. Read status synchronization when you open a message is planned, subject to the new permission and release."], ["Encrypted local storage", "Mailbox data is stored on your device in the V4 app."], ["On-device intelligence", "Local rules, search and writing templates help you work with saved email without remote AI inference."]].map(([t, d]) => (
              <div key={t} className="border-t border-foreground pt-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-6 text-sm font-medium">
            <Link to="/privacy" className="text-primary hover:underline">Privacy Policy →</Link>
            <Link to="/google-data-use" className="text-primary hover:underline">Google Data Use →</Link>
            <Link to="/terms" className="text-primary hover:underline">Terms of Service →</Link>
            <Link to="/support" className="text-primary hover:underline">Support →</Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">Briefsight’s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-primary hover:underline">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
          <div className="mt-20 flex flex-wrap items-center gap-3 border-t border-border pt-8 text-sm">
            <span className="mr-3 text-muted-foreground">Providers</span>
            <span className="rounded-full bg-navy px-3.5 py-1.5 text-navy-foreground">Gmail first</span>
            <span className="rounded-full border border-border px-3.5 py-1.5 text-muted-foreground">Outlook · Planned</span>
            <span className="rounded-full border border-border px-3.5 py-1.5 text-muted-foreground">iCloud · Planned</span>
          </div>
        </div>
      </section>

      <section id="availability" className="mx-auto max-w-6xl px-6 py-32 text-center">
        <h2 className="mx-auto max-w-3xl text-5xl font-semibold leading-[1] tracking-[-0.04em] md:text-7xl">A little more clarity in every day.</h2>
        <p className="mt-6 text-lg text-muted-foreground">Gmail on Android is our first integration.</p>
        <div className="mt-9"><WaitlistForm dark /></div>
        <p className="mt-6 text-sm text-muted-foreground">Questions? <a href="mailto:support@briefsight.app" className="text-primary hover:underline">support@briefsight.app</a></p>
      </section>

      </main>
      <Footer />
    </div>
  );
}
