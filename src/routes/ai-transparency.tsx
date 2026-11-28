import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { policyLink } from "@/components/site/PolicyDetails";

const description = "How Briefsight handles briefings, summaries, and drafts in the Gmail verification build.";

export const Route = createFileRoute("/ai-transparency")({
  head: () => ({ meta: [{ title: "AI Transparency — Briefsight" }, { name: "description", content: description }, { property: "og:title", content: "AI Transparency — Briefsight" }, { property: "og:description", content: description }] }),
  component: () => (
    <DocPage final eyebrow="Trust" title="AI Transparency" intro={description}>
      <p>The Gmail verification build keeps cloud AI processing of real Gmail content disabled. Supported features can process relevant email information on your device. Development tests on Gemini Free use only synthetic examples.</p>
      <p>Review drafts and summaries against their source messages before using them. Briefsight’s Gmail access is read-only, so it cannot send messages on your behalf.</p>
      <p>See <a className={policyLink} href="/google-data-use">Google Data Use</a> for how Briefsight handles Gmail information.</p>
    </DocPage>
  ),
});
