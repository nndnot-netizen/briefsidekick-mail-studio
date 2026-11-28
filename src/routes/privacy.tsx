import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How Briefsight handles your information, and the choices you have.";
const H = ({ children }: { children: string }) => <h2 className="pt-4 text-xl font-semibold tracking-tight">{children}</h2>;

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "Privacy Policy — Briefsight" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <DocPage eyebrow="Legal" title="Privacy Policy" intro={d}>
      <H>What Briefsight does</H>
      <p>Briefsight requests read-only Gmail access to show your inbox, display messages and attachments you open, and group emails into conversations. Briefsight can help prepare drafts for you to review. It cannot send, edit, or delete messages in your Gmail account.</p>
      <H>What we store</H>
      <p>On your device, Briefsight uses encrypted storage for mailbox snapshots, indexed email details, and drafts. When you open or share an attachment, the app may create a temporary copy in its device cache.</p>
      <p>Our servers store an encrypted Gmail authorization credential and an index containing email subjects, participants, timestamps, labels, and conversation details. Our Google Cloud service retrieves message text and attachments when needed. We do not keep a permanent archive of full Gmail message bodies or attachments in our cloud database.</p>
      <H>Cloud AI</H>
      <p>When you request an AI briefing, summary, or draft and explicitly approve cloud processing, Briefsight sends relevant email subjects or excerpts and, where applicable, your instructions to Google Gemini to generate the result. Briefsight does not send Gmail authorization credentials or attachment files to the AI provider.</p>
      <H>Disconnecting Gmail</H>
      <p>To revoke Briefsight’s Gmail access, open your <a href="https://myaccount.google.com/connections" className="text-primary hover:underline">Google Account connections</a>, select Briefsight, and choose Remove access. This stops Briefsight from retrieving new Gmail data.</p>
      <p>To request deletion of data Briefsight already holds, email <a href="mailto:dev@briefsight.app" className="text-primary hover:underline">dev@briefsight.app</a> or see <a href="/delete-account" className="text-primary hover:underline">Delete your account</a>. Your original emails remain in Gmail.</p>
    </DocPage>
  ),
});
