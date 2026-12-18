import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyPage, caseStudyHead } from "@/components/case-study/CaseStudyPage";
import { getCaseStudy } from "@/content/case-studies";

const { study, next } = getCaseStudy("document-integrations");

export const Route = createFileRoute("/work/document-integrations")({
  head: () => caseStudyHead(study),
  component: () => <CaseStudyPage study={study} next={next} />,
});
