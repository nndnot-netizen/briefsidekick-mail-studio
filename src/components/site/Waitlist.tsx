import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { joinWaitlist } from "@/lib/waitlist.functions";

export function WaitlistForm({ dark }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const join = useServerFn(joinWaitlist);
  const m = useMutation({ mutationFn: join });

  function submit(e: FormEvent) {
    e.preventDefault();
    if (m.isPending) return;
    if (email.trim().length > 255 || !/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Please enter a valid email address.");
    setError("");
    m.mutate({ data: { email: email.trim() } }, { onSuccess: (r) => { if (!r.ok) setError("The waitlist is temporarily unavailable. Please try again."); }, onError: () => setError("The waitlist is temporarily unavailable. Please try again.") });
  }

  if (m.data?.ok) {
    return <p role="status" className="mx-auto max-w-md rounded-2xl bg-secondary px-5 py-4 text-[15px] text-foreground">You're on the list. We'll email you when Briefsight is ready.</p>;
  }
  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-md" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={dark ? "wl-email-2" : "wl-email"} className="sr-only">Email address</label>
        <input id={dark ? "wl-email-2" : "wl-email"} type="email" autoComplete="email" required maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com"
          className="h-12 w-full min-w-0 shrink-0 rounded-full sm:w-auto sm:flex-1 border border-border bg-card px-5 text-[15px] outline-hidden focus:border-primary" />
        <button type="submit" disabled={m.isPending} className="h-12 shrink-0 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60">
          {m.isPending ? "Joining…" : "Join the waitlist"}
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">We use your submitted email to notify you about availability. No Gmail connection is required. See our <a href="/privacy" className="text-primary underline">Privacy Policy</a>.</p>
      {error && <p role="alert" className="mt-2 text-sm text-destructive">{error} You can also <a href="mailto:support@briefsight.app?subject=Briefsight%20waitlist" className="underline">contact us</a>.</p>}
    </form>
  );
}
