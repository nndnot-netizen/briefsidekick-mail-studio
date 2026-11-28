import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — Briefsight" }, { name: "description", content: "The terms that apply when you use Briefsight." }, { property: "og:title", content: "Terms of Service — Briefsight" }, { property: "og:description", content: "The terms that apply when you use Briefsight." }] }),
  component: () => <DocPage eyebrow="Legal" title="Terms of Service" intro="The terms that apply when you use Briefsight." />,
});
