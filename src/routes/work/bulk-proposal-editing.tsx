import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyPage, caseStudyHead } from "@/components/case-study/CaseStudyPage";
import { BulkEditDemo } from "@/components/case-study/demos/BulkEditDemo";
import { getCaseStudy } from "@/content/case-studies";

const { study, next } = getCaseStudy("bulk-proposal-editing");

export const Route = createFileRoute("/work/bulk-proposal-editing")({
  head: () => caseStudyHead(study),
  component: () => <CaseStudyPage study={study} next={next} prototype={<BulkEditDemo />} />,
});
