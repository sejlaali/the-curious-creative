import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyPage, caseStudyHead } from "@/components/case-study/CaseStudyPage";
import { getCaseStudy } from "@/content/case-studies";

const { study, next } = getCaseStudy("shredai");

export const Route = createFileRoute("/work/shredai")({
  head: () => caseStudyHead(study),
  component: () => <CaseStudyPage study={study} next={next} />,
});
