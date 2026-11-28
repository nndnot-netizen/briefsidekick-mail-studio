import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

export const Route = createFileRoute("/ai-transparency")({
  head: () => ({ meta: [{ title: "AI Transparency — Briefsight" }, { name: "description", content: "Which Briefsight features use AI, and how you stay in control of them." }, { property: "og:title", content: "AI Transparency — Briefsight" }, { property: "og:description", content: "Which Briefsight features use AI, and how you stay in control of them." }] }),
  component: () => <DocPage eyebrow="Trust" title="AI Transparency" intro="Which Briefsight features use AI, and how you stay in control of them." />,
});
