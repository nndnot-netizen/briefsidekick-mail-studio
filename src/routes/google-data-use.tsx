import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { GoogleLimitedUse, PolicyHeading as H, PolicyStatus, policyLink } from "@/components/site/PolicyDetails";
import { GOOGLE_CONNECTIONS_URL, PRIVACY_PATH } from "@/lib/site-policy";

const description = "Why Briefsight requests read-only Gmail access and how it uses Google user data.";

export const Route = createFileRoute("/google-data-use")({
  head: () => ({ meta: [{ title: "Google Data Use — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "Google Data Use — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Privacy" title="Google Data Use" intro={description}>
      <PolicyStatus />
      <H>Requested permission</H>
      <p>Briefsight requests <code className="break-all">https://www.googleapis.com/auth/gmail.readonly</code> to sync and display your inbox, group conversations, and retrieve message content and attachments. Metadata-only access would not let you open full messages or attachments.</p>
      <H>Where Gmail data is processed</H>
      <p>Google Cloud Run reads Gmail through authorized requests. Supabase stores mailbox records, encrypted refresh credentials, and a metadata index. Briefsight caches mailbox information and drafts on your device using encrypted SQLite. Optional Android alerts use Expo Push and Firebase Cloud Messaging. The Gmail verification build keeps cloud AI processing of real Gmail data disabled.</p>
      <H>Google Limited Use</H>
      <GoogleLimitedUse />
      <H>Control access</H>
      <p>Open <a className={policyLink} href={GOOGLE_CONNECTIONS_URL}>Google Account connections</a>, select Briefsight, and choose <strong>Remove access</strong>. For data already held by Briefsight, see <a className={policyLink} href="/data-management">Data Management</a>. The <a className={policyLink} href={PRIVACY_PATH}>Privacy Policy</a> covers storage, sharing, retention, and deletion.</p>
    </DocPage>
  ),
});
