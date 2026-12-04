import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

const d = "How Briefsight uses local intelligence and how you stay in control.";
export const Route = createFileRoute("/ai-transparency")({
  head: () => ({
    meta: [{ title: "AI Transparency — Briefsight" }, { name: "description", content: d }, { property: "og:title", content: "AI Transparency — Briefsight" }, { property: "og:description", content: d }],
    links: [{ rel: "canonical", href: "https://briefsight.app/ai-transparency" }],
  }),
  component: () => (
    <DocPage final eyebrow="Trust" title="AI Transparency" intro={d}>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">On-device processing</h2>
      <p>The current production app uses deterministic local rules for classification and source-linked briefings, local database search and conversation context, extractive message summaries and writing templates. A development-only model runtime checks synthetic examples; it is not a production email-generation engine. There is no cloud AI fallback. Future model capabilities will be disclosed before use.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">What AI can and cannot do</h2>
      <p>Local intelligence can help highlight actions, extract key sentences and create draft starters from available information. It can miss information, misinterpret dates or generate incorrect details. Review source messages and edit drafts. Generated content does not authorize sending or autonomous mailbox actions. The planned mark-as-read feature is a separate deterministic action caused by opening a message, not by an AI decision.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Your information</h2>
      <p>Email and derived information are processed locally for your own features, not used to train generalized AI models or sent to a remote AI provider by V4. Read the <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/google-data-use" className="text-primary hover:underline">Google Data Use</a> for full details.</p>
    </DocPage>
  ),
});
