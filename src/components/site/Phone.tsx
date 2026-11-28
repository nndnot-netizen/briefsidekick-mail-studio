import type { ReactNode } from "react";

export function Phone({ children, title, className = "" }: { children: ReactNode; title: string; className?: string }) {
  return (
    <div className={`relative w-[270px] shrink-0 text-left rounded-[44px] bg-navy p-[9px] shadow-[var(--shadow-phone)] ${className}`}>
      <div className="relative h-[560px] overflow-hidden rounded-[36px] bg-card">
        <div className="absolute left-1/2 top-2.5 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-navy" />
        <div className="px-5 pt-12">
          <div className="text-[22px] font-semibold tracking-tight">{title}</div>
        </div>
        <div className="px-4 pt-3 text-[12px] leading-snug">{children}</div>
        <TabBar active={title} />
      </div>
    </div>
  );
}

const tabs: { name: string; paths: string[] }[] = [
  { name: "Generate", paths: ["M9.9 2 7.8 8.5a2 2 0 0 1-1.3 1.3L0 12l6.5 2.2a2 2 0 0 1 1.3 1.3L9.9 22l2.2-6.5a2 2 0 0 1 1.3-1.3L20 12l-6.6-2.2a2 2 0 0 1-1.3-1.3Z"] },
  { name: "Inbox", paths: ["M22 12h-6l-2 3h-4l-2-3H2", "M5.5 5.5 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.5A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.5Z"] },
  { name: "Chat", paths: ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"] },
  { name: "Write", paths: ["M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M16 4l4 4M10 14l1-4 8-8a2.8 2.8 0 0 1 4 4l-8 8-5 1Z"] },
];
const tx: Record<string, string> = { Generate: "translate(2 0)", Write: "translate(-1 0)" };

function TabBar({ active }: { active: string }) {
  return (
    <div
      className="absolute inset-x-2.5 bottom-3 grid h-12 grid-cols-4 rounded-full p-[3px] backdrop-blur-xl"
      style={{ background: "linear-gradient(160deg, rgba(254,252,246,0.92), rgba(250,246,238,0.75))", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.8), 0 4px 18px rgba(21,32,57,0.08)" }}
    >
      {tabs.map((t) => {
        const on = t.name === active;
        return (
          <div key={t.name} className="flex flex-col items-center justify-center gap-0.5 rounded-full" style={{ color: on ? "#0044C6" : "#353B46", background: on ? "#DFE3EB" : "transparent", boxShadow: on ? "inset 0 1px 1px rgba(255,255,255,0.6)" : undefined }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
              {t.paths.map((d, i) => <path key={i} d={d} transform={i === t.paths.length - 1 ? tx[t.name] : undefined} />)}
            </svg>
            <span className="text-[9px] font-medium leading-none">{t.name}</span>
          </div>
        );
      })}
    </div>
  );
}

export function GenerateScreen() {
  return (
    <div className="space-y-3">
      <p className="text-muted-foreground">Today · 6 things worth your time</p>
      <div className="rounded-2xl bg-navy p-3.5 text-navy-foreground">
        <div className="text-[10px] uppercase tracking-widest opacity-60">Briefing</div>
        <p className="mt-1.5">Contract from Halden Studio needs a signature by Friday. Two invoices are due this week.</p>
      </div>
      <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Actions</div>
      {[["Sign Halden agreement", "Due Fri"], ["Confirm Lisbon dinner", "Today"], ["Review Q3 deck from Maya", "Tue"]].map(([a, d]) => (
        <div key={a} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5">
          <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-full border border-primary" />{a}</span>
          <span className="text-muted-foreground">{d}</span>
        </div>
      ))}
      <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Good to know</div>
      <p className="rounded-xl bg-secondary px-3 py-2.5">Your flight to Lisbon moved to 9:40.</p>
    </div>
  );
}

export function InboxScreen() {
  const rows = [
    ["Maya Chen", "Q3 review deck", "Attached the final version. Happy to walk through…", "9:41"],
    ["Halden Studio", "Agreement ready", "Please find the agreement for signature…", "8:12"],
    ["Tomás Ruiz", "Dinner Thursday?", "We booked the place near the river…", "Yest."],
    ["Northwind Air", "Schedule change", "Your departure time has been updated…", "Yest."],
    ["Priya Nair", "Intro: design lead", "Wanted to connect you two —", "Mon"],
  ];
  return (
    <div>
      <div className="mb-3 rounded-xl bg-secondary px-3 py-2 text-muted-foreground">Search mail</div>
      <div className="mb-2 flex gap-1.5 text-[10px]">
        {["All", "Action needed", "Waiting"].map((c, i) => (
          <span key={c} className={`rounded-full px-2.5 py-1 ${i === 1 ? "bg-navy text-navy-foreground" : "bg-secondary"}`}>{c}</span>
        ))}
      </div>
      {rows.map(([n, s, p, t], i) => (
        <div key={n} className="border-b border-border py-2.5">
          <div className="flex justify-between"><span className={i < 2 ? "font-semibold" : "font-medium"}>{n}</span><span className="text-muted-foreground">{t}</span></div>
          <div>{s}</div>
          <div className="truncate text-muted-foreground">{p}</div>
        </div>
      ))}
    </div>
  );
}

export function ChatScreen() {
  return (
    <div className="flex flex-col gap-2">
      <div className="mb-1 flex items-center gap-2 border-b border-border pb-2.5">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground">MC</span>
        <div><div className="font-semibold">Maya Chen</div><div className="text-[10px] text-muted-foreground">12 emails · 3 threads</div></div>
      </div>
      <Bubble>Attached the final Q3 deck. Can you look before Tuesday?</Bubble>
      <Bubble me>Of course — I'll send notes tomorrow morning.</Bubble>
      <Bubble>Perfect. Slide 14 is the one I'm least sure about.</Bubble>
      <Bubble me>Noted. Looks strong overall.</Bubble>
      <div className="mt-1 rounded-full border border-border px-3 py-2 text-muted-foreground">Reply by email…</div>
    </div>
  );
}
function Bubble({ children, me }: { children: ReactNode; me?: boolean }) {
  return <div className={`max-w-[80%] rounded-2xl px-3 py-2 ${me ? "self-end rounded-br-md bg-primary text-primary-foreground" : "self-start rounded-bl-md bg-secondary"}`}>{children}</div>;
}

export function WriteScreen() {
  return (
    <div className="space-y-3">
      <div className="flex gap-1 rounded-xl bg-secondary p-1 text-center text-[11px]">
        {["Describe", "Reply", "Summarize"].map((t, i) => (
          <span key={t} className={`flex-1 rounded-lg py-1.5 ${i === 0 ? "bg-card font-medium shadow-xs" : "text-muted-foreground"}`}>{t}</span>
        ))}
      </div>
      <div className="rounded-xl border border-border p-3 text-muted-foreground">"Politely move Thursday's dinner to Friday, same time."</div>
      <div className="rounded-xl bg-accent/60 p-3">
        <div className="text-[10px] font-medium uppercase tracking-widest text-accent-foreground">Draft</div>
        <p className="mt-1.5">Hi Tomás, would Friday at the same time work instead? Something came up Thursday evening. Looking forward to it.</p>
      </div>
      <div className="flex gap-2">
        <span className="flex-1 rounded-full border border-border py-2 text-center">Edit</span>
        <span className="flex-1 rounded-full bg-navy py-2 text-center text-navy-foreground">Use draft</span>
      </div>
      <p className="text-[10px] text-muted-foreground">Nothing is sent without your review.</p>
    </div>
  );
}
