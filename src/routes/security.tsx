import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

export const Route = createFileRoute("/security")({
  head: () => ({ meta: [{ title: "Security — Briefsight" }, { name: "description", content: "How we protect your account and your email." }, { property: "og:title", content: "Security — Briefsight" }, { property: "og:description", content: "How we protect your account and your email." }] }),
  component: () => <DocPage eyebrow="Trust" title="Security" intro="How we protect your account and your email." />,
});
