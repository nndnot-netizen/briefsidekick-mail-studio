import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How Briefsight helps protect your account and email.";
export const Route = createFileRoute("/security")({
  head: () => ({
    meta: [{ title: "Security — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Security — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/security" }],
  }),
  component: () => (
    <DocPage final eyebrow="Trust" title="Security" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Direct provider authorization</h2>
      <p>Google handles account selection and consent. The current Android app uses direct Gmail API access, scoped to the connected account, without sending Gmail credentials to a Briefsight gateway. Earlier builds request read-only permission. Android development candidate 1.0.48 requests gmail.modify with user authorization; its write path is limited to the opened message's UNREAD label. Applicable Google verification and physical acceptance remain required before public release. No general-purpose mailbox mutation tools are exposed to local intelligence.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Local protection</h2>
      <p>Mailbox storage uses SQLCipher encryption and device-protected key material. The design excludes mail storage from cloud backups and separates mailbox data. Optional Android app lock uses the system device credential or supported strong biometrics. Android screen privacy controls block screenshots by default, with an opt-in setting to allow capture; recent-app protection depends on the device and operating system. The lock is a UI barrier rather than a second database encryption layer. It does not protect a compromised OS, rooted device or an attached debugger. Background checks, if enabled, can still access encrypted data as needed to synchronize and display generic local notifications.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Website and data boundaries</h2>
      <p>The Cloudflare-hosted website and optional Supabase waitlist are separate from the mobile mailbox store. The website does not connect to Gmail or receive OAuth tokens or mailbox contents. Waitlist submissions use a server-side function with private credentials. No claim of an external security certification or completed Google assessment is made.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Responsible disclosure</h2>
      <p>No software is guaranteed secure. If you discover a security issue, contact <a href="mailto:support@briefsight.app?subject=Security%20report" className="text-primary hover:underline">support@briefsight.app</a> with a description and non-sensitive reproduction steps. Do not include real mail contents, passwords or OAuth tokens. See our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/data-management" className="text-primary hover:underline">Data Management</a> pages.</p>
    </DocPage>
  ),
});
