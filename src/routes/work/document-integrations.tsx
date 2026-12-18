import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyPage, caseStudyHead } from "@/components/case-study/CaseStudyPage";
import { IntegrationDemo } from "@/components/case-study/demos/IntegrationDemo";
import { getCaseStudy } from "@/content/case-studies";

const { study, next } = getCaseStudy("document-integrations");

export const Route = createFileRoute("/work/document-integrations")({
  head: () => caseStudyHead(study),
  component: () => <CaseStudyPage study={study} next={next} prototype={<IntegrationDemo />} />,
});
