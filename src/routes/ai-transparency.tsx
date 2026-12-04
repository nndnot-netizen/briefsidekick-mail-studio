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
      <p>Briefings, ranking, search, summaries and writing assistance use local rules, retrieval and supported local models. Model availability depends on your device and installed build. There is no cloud AI fallback in the current V4 mailbox app. When a model is unavailable, only supported local alternatives are offered.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">What AI can and cannot do</h2>
      <p>AI can help highlight actions, summarize available messages or draft text. It can miss information, misinterpret dates or generate incorrect details. Review source messages and edit drafts. Generated content does not authorize sending or autonomous mailbox actions.</p>
      <h2 className="pt-4 text-xl font-semibold tracking-tight">Your information</h2>
      <p>Email and derived information are processed locally for your own features, not used to train generalized AI models or sent to a remote AI provider by V4. Read the <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/google-data-use" className="text-primary hover:underline">Google Data Use</a> for full details.</p>
    </DocPage>
  ),
});
