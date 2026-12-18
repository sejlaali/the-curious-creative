import type { ReactNode } from "react";
import { BulkEditPreview, IntegrationPreview, ShredAIPreview } from "@/components/case-study/previews";

/**
 * Case-study content lives here so copy can be edited without touching layout.
 * Anything wrapped in <Confirm> is a placeholder: it renders as a visible dashed
 * chip until Sejla replaces it with the real detail (or deletes it).
 */

export function Confirm({ children }: { children: ReactNode }) {
  return (
    <span className="confirm-chip">
      <span className="sr-only">Placeholder, to confirm: </span>
      {children}
    </span>
  );
}

export type CaseStudySlug = "shredai" | "document-integrations" | "bulk-proposal-editing";

export type Decision = { title: string; body: ReactNode };

export type CaseStudy = {
  slug: CaseStudySlug;
  path: "/work/shredai" | "/work/document-integrations" | "/work/bulk-proposal-editing";
  number: string;
  name: string;
  /** Headline, with the emphasised word passed separately so it can be set in italic serif. */
  headline: { before: string; emphasis: string; after?: string };
  type: string;
  theme: string;
  cardSummary: string;
  summary: string;
  meta: { label: string; value: ReactNode }[];
  seo: { title: string; description: string };
  Preview: () => ReactNode;
  overview: ReactNode;
  challenge: { intro: ReactNode; points: ReactNode[] };
  role: { owned: ReactNode[]; collaborated: ReactNode };
  decisions: Decision[];
  solution: { intro: ReactNode; demonstrates: string[] };
  technical: { stack: string[]; considerations: Decision[] };
  reflection: { learned: ReactNode; next: ReactNode };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "shredai",
    path: "/work/shredai",
    number: "01",
    name: "ShredAI",
    headline: { before: "Building a ", emphasis: "real-time", after: " AI experience." },
    type: "AI product · UI engineering",
    theme: "bg-blush",
    cardSummary:
      "An AI writing assistant for proposals and pursuits. I built the streaming, multi-chat interface that makes working with AI feel responsive and intuitive, not like a basic chatbot.",
    summary:
      "ShredAI helps teams draft proposal and pursuit content with AI. I worked on the frontend people actually spend time in: streaming responses, multiple conversations, and all the small states in between.",
    meta: [
      { label: "Role", value: "Software Engineer II, frontend" },
      { label: "Company", value: "OpenAsset" },
      { label: "Timeline", value: <Confirm>Year(s) shipped</Confirm> },
      { label: "Stack", value: "React, TypeScript, GraphQL, Apollo Client" },
    ],
    seo: {
      title: "ShredAI case study · Sejla Ali",
      description:
        "How Sejla Ali built a real-time, streaming, multi-chat AI interface for proposal writing, with an interactive conceptual prototype.",
    },
    Preview: () => <ShredAIPreview size="lg" />,
    overview: (
      <>
        Writing proposals is slow, repetitive, and high-stakes. ShredAI is an AI assistant that helps teams draft and refine
        proposal and pursuit content, and it reached 100+ customers. My work focused on the experience of working <em>with</em>{" "}
        the AI: asking, waiting, reading, refining, and coming back later.
      </>
    ),
    challenge: {
      intro:
        "A chat box is easy to build. A chat experience people trust with real work is not. The hard parts were mostly about time and state.",
      points: [
        "Long AI responses take a while. A spinner and a blank screen feel broken, even when nothing is wrong.",
        "People work on more than one thing at once, so a single conversation quickly becomes a bottleneck.",
        "A response can stall or fail halfway through, and the interface still needs to make sense when it does.",
        "Many people arrive not knowing what to ask, so an empty prompt box is its own kind of friction.",
      ],
    },
    role: {
      owned: [
        "Built the real-time streaming chat UI, so responses appear progressively as they are generated.",
        "Built multi-chat interactions: starting, switching between, and returning to conversations.",
        "Shaped the interface states people see while working with the AI: waiting, streaming, done, and error.",
      ],
      collaborated: (
        <>
          Worked alongside <Confirm>product, design, and backend/AI partners</Confirm> on how the experience should behave, and
          used what we heard from customers to decide what to refine next.
        </>
      ),
    },
    decisions: [
      {
        title: "Stream the answer, don't hide it",
        body: "Showing text as it arrives turns waiting into reading. It also lets people judge early whether a response is heading in the right direction.",
      },
      {
        title: "Treat conversations like workspaces",
        body: "Separate conversations let people keep a cover letter, an executive summary, and a quick question apart, and come back to each without losing context.",
      },
      {
        title: "Help people start",
        body: "Suggested prompts and contextual actions lower the cost of the first message and hint at what the assistant is good at.",
      },
      {
        title: "Design the in-between states",
        body: (
          <>
            Most of the experience happens between “sent” and “done”. Each state got a clear visual: thinking, streaming, complete,
            and failed with a way to retry. <Confirm>Add a specific trade-off you weighed, e.g. stopping a response early.</Confirm>
          </>
        ),
      },
    ],
    solution: {
      intro:
        "A small, original prototype of the core interaction: a multi-chat assistant that streams its responses. It uses fictional content and is not the real product.",
      demonstrates: ["A realistic conversation", "Progressively streamed responses", "Starting a new chat", "Switching between chats", "Suggested prompts and contextual actions"],
    },
    technical: {
      stack: ["React", "TypeScript", "GraphQL", "Apollo Client", "Streamed responses"],
      considerations: [
        {
          title: "Real-time UI state",
          body: "Keeping streamed text, message history, and the conversation list in sync as tokens arrive, without the UI flickering or jumping.",
        },
        {
          title: "Streaming delivery",
          body: (
            <>
              Rendering partial responses as they arrive from the server. <Confirm>How responses were streamed, e.g. subscriptions or SSE</Confirm>
            </>
          ),
        },
        {
          title: "Switching mid-stream",
          body: "Making sure a response keeps its place when someone moves to another conversation and back.",
        },
      ],
    },
    reflection: {
      learned:
        "AI interfaces are mostly about trust and time. The model matters, but so does whether people can tell what is happening, recover when something goes wrong, and pick up where they left off.",
      next: <Confirm>What you'd improve next, e.g. editing responses in place or richer feedback on answers.</Confirm>,
    },
  },
  {
    slug: "document-integrations",
    path: "/work/document-integrations",
    number: "02",
    name: "Egnyte & SharePoint",
    headline: { before: "Making document integrations ", emphasis: "easier", after: " to trust." },
    type: "Integrations · Workflow design",
    theme: "bg-accent",
    cardSummary:
      "Connecting a product to Egnyte and SharePoint. A story about turning a complex setup into clear steps, honest status, and feedback people can act on.",
    summary:
      "Connecting two platforms sounds simple until you're the person doing it. This work was about making integration setup and document access understandable, with fewer dead ends.",
    meta: [
      { label: "Role", value: <Confirm>Your role on this work</Confirm> },
      { label: "Company", value: "OpenAsset" },
      { label: "Timeline", value: <Confirm>Year(s)</Confirm> },
      { label: "Focus", value: "Integration setup, document workflows" },
    ],
    seo: {
      title: "Egnyte & SharePoint integration case study · Sejla Ali",
      description:
        "How Sejla Ali approached integration setup and document-management workflows: clear steps, honest status, and useful feedback. Includes a conceptual prototype.",
    },
    Preview: () => <IntegrationPreview />,
    overview: (
      <>
        Teams keep their documents in tools like Egnyte and SharePoint. Connecting those to the product they work in day to day
        should save time, but only if setup is understandable and people can tell what is actually connected.{" "}
        <Confirm>One line on what the integration let customers do.</Confirm>
      </>
    ),
    challenge: {
      intro: "Integrations fail quietly. The difficulty is rarely one screen; it's the gaps between steps.",
      points: [
        "Setup touches accounts, permissions, and folders that live in another system.",
        "It's often done once, by an admin, so nobody builds up muscle memory for it.",
        "When something goes wrong, generic errors leave people guessing (and opening support tickets).",
        "After setup, people still need to know: is this connected, and what can I see?",
      ],
    },
    role: {
      owned: [
        <>Worked on integration-related product experiences and the workflows around them. <Confirm>Specific parts you owned.</Confirm></>,
        "Focused on setup steps, connection feedback, and how connected documents show up for people.",
      ],
      collaborated: (
        <>
          <Confirm>Who you worked with, e.g. product, support, backend.</Confirm> My support background helped here: I'd seen
          first-hand where setup confused people.
        </>
      ),
    },
    decisions: [
      {
        title: "Break setup into steps people can follow",
        body: "One step per decision: connect an account, choose what to share, review, then sync. Each step says why it's needed.",
      },
      {
        title: "Always show the connection's status",
        body: "Connecting, connected, needs attention, disconnected. A status people can see is a support ticket that doesn't get filed.",
      },
      {
        title: "Errors should say what to do next",
        body: "“Something went wrong” isn't feedback. A useful error names the problem in plain language and offers the next action.",
      },
      {
        title: "Reduce friction, keep control",
        body: <>Sensible defaults speed things up, but people should still see and change what is being connected. <Confirm>A real trade-off from this work.</Confirm></>,
      },
    ],
    solution: {
      intro:
        "An original prototype of an integration setup flow with a fictional document provider. It shows the interaction patterns, not the real product or its implementation.",
      demonstrates: ["A multi-step setup flow", "Connecting a fictional provider", "Connection status", "Success and error feedback", "A simple view of connected documents"],
    },
    technical: {
      stack: ["React", "TypeScript", "GraphQL", "Third-party APIs"],
      considerations: [
        {
          title: "Authentication handoff",
          body: <>Sending people to another service to sign in and bringing them back to the right place. <Confirm>Confirm this is accurate to share.</Confirm></>,
        },
        {
          title: "Status as a first-class state",
          body: "Modelling connection state explicitly so every screen can show the same, honest answer.",
        },
        {
          title: "Failure handling",
          body: "Mapping errors from external systems to messages and actions people can understand.",
        },
      ],
    },
    reflection: {
      learned:
        "Integrations are a trust exercise. Clear feedback at each step does more for confidence than any amount of polish on a single screen.",
      next: <Confirm>What you'd improve next.</Confirm>,
    },
  },
  {
    slug: "bulk-proposal-editing",
    path: "/work/bulk-proposal-editing",
    number: "03",
    name: "Bulk proposal editing",
    headline: { before: "Making proposal editing ", emphasis: "more efficient." },
    type: "Workflow design · UI engineering",
    theme: "bg-secondary",
    cardSummary:
      "Editing many proposal items at once without losing track. A balance of speed, clarity, and control, with a review step before anything changes.",
    summary:
      "Proposals are built from lots of small pieces, and the same edit often needs to happen in many places. This work made repetitive editing manageable without taking control away from people.",
    meta: [
      { label: "Role", value: "Software Engineer II" },
      { label: "Company", value: "OpenAsset" },
      { label: "Timeline", value: <Confirm>Year(s)</Confirm> },
      { label: "Stack", value: "React, TypeScript, GraphQL, AI agents" },
    ],
    seo: {
      title: "Bulk proposal editing case study · Sejla Ali",
      description:
        "How Sejla Ali approached bulk editing for large sets of proposal content: select, edit, review, and confirm. Includes a conceptual prototype.",
    },
    Preview: () => <BulkEditPreview />,
    overview: (
      <>
        Updating the same detail across dozens of proposal items, one at a time, is slow and easy to get wrong. I shipped bulk
        proposal editing, using parallel AI agents, so people can make changes across many items at once.{" "}
        <Confirm>One line on how AI fit into the edit.</Confirm>
      </>
    ),
    challenge: {
      intro: "Bulk actions are powerful, and that's exactly the problem: a mistake is also made in bulk.",
      points: [
        "Large sets of content are hard to scan, so it's easy to miss what's selected.",
        "Repetitive edits are tedious, but people still need to trust each change.",
        "Applying a change to many items needs clear progress and a clear result.",
      ],
    },
    role: {
      owned: [
        "Shipped bulk proposal editing using parallel AI agents.",
        <>Worked on making repetitive editing tasks more manageable. <Confirm>Specific parts you owned.</Confirm></>,
      ],
      collaborated: <Confirm>Who you collaborated with and how.</Confirm>,
    },
    decisions: [
      {
        title: "Select, then act",
        body: "Make selection obvious and persistent: a clear count, a way to select all, and a way to back out.",
      },
      {
        title: "Review before applying",
        body: "Show what will change before it changes. A short review step costs seconds and prevents the expensive mistakes.",
      },
      {
        title: "Confirm the outcome",
        body: "After applying, say what happened: how many items changed, and whether anything needs attention.",
      },
      {
        title: "Efficiency vs. control",
        body: <>The faster the action, the more important the safety net. <Confirm>A real trade-off, e.g. how much review was required.</Confirm></>,
      },
    ],
    solution: {
      intro:
        "An original prototype of a bulk-editing workflow on fictional proposal content. It demonstrates the interaction pattern, not the real product.",
      demonstrates: ["A list of fictional proposal content", "Selecting multiple items", "A bulk edit action", "A review step", "Confirmation and feedback"],
    },
    technical: {
      stack: ["React", "TypeScript", "GraphQL", "Parallel AI agents"],
      considerations: [
        {
          title: "Selection state",
          body: "Keeping selection reliable across a large list, including select-all and partial selection.",
        },
        {
          title: "Parallel work, clear progress",
          body: <>Running edits in parallel while showing progress and per-item results. <Confirm>Confirm what's OK to share here.</Confirm></>,
        },
        {
          title: "Partial failure",
          body: "Handling the case where most items succeed and a few don't, without hiding either.",
        },
      ],
    },
    reflection: {
      learned:
        "Speed only feels good when people stay in control. The review and confirmation steps are what make a bulk action feel safe enough to use.",
      next: <Confirm>What you'd improve next.</Confirm>,
    },
  },
];

export function getCaseStudy(slug: CaseStudySlug): { study: CaseStudy; next: CaseStudy } {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  if (index === -1) throw new Error(`Unknown case study: ${slug}`);
  return { study: caseStudies[index]!, next: caseStudies[(index + 1) % caseStudies.length]! };
}
