import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";

export const Route = createFileRoute("/data-management")({
  head: () => ({ meta: [{ title: "Data Management — Briefsight" }, { name: "description", content: "How to view, export and remove the data associated with your account." }, { property: "og:title", content: "Data Management — Briefsight" }, { property: "og:description", content: "How to view, export and remove the data associated with your account." }] }),
  component: () => <DocPage eyebrow="Privacy" title="Data Management" intro="How to view, export and remove the data associated with your account." />,
});
