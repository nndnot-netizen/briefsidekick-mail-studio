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
      <p>The development app uses local classification, source-linked briefings, local database search and conversation context, extractive message summaries and writing templates. Optional locally imported text models support editable drafts and source-backed highlights, with synthetic benchmark checks. The model runtime is not a production email-generation engine until physical acceptance and quality testing are complete. There is no cloud AI fallback. Future model distribution will be disclosed before release.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">What AI can and cannot do</h2>
      <p>Local intelligence can help highlight actions, extract key sentences and create draft starters from available information. It can miss information, misinterpret dates or generate incorrect details. Review source messages and edit drafts. Generated content does not authorize sending or autonomous mailbox actions. Mark-as-read in the development candidate is a separate deterministic action caused by deliberately opening a message, not by an AI decision.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Your information</h2>
      <p>Email and derived information are processed locally for your own features, not used to train generalized AI models or sent to a remote AI provider by V4. Read the <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/google-data-use" className="text-primary hover:underline">Google Data Use</a> for full details.</p>
    </DocPage>
  ),
});
