import type { ReactNode } from "react";
import {
  BulkEditPreview,
  IntegrationPreview,
  ShredAIPreview,
} from "@/components/case-study/previews";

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
  name: string;
  headline: string;
  type: string;
  /** Background of the coloured field behind the preview. */
  theme: string;
  cardSummary: string;
  summary: string;
  meta: { label: string; value: ReactNode }[];
  seo: { title: string; description: string };
  Preview: () => ReactNode;
  overview: ReactNode;
  results: { label: string; intro: ReactNode; points?: Decision[] };
  challenge: { intro: ReactNode; points: ReactNode[] };
  role: { owned: ReactNode[]; collaborated: ReactNode };
  decisions: Decision[];
  solution: { intro: ReactNode };
  technical: { stack: string[]; considerations: Decision[] };
  reflection: { learned: ReactNode; next: ReactNode };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "shredai",
    path: "/work/shredai",
    name: "ShredAI",
    headline: "Building a real-time AI experience.",
    type: "AI product, UI engineering",
    theme: "bg-field-ochre",
    cardSummary:
      "An AI writing assistant for proposals and pursuits. I built the streaming, multi-chat interface that makes working with AI feel responsive and intuitive, not like a basic chatbot.",
    summary:
      "ShredAI helps teams draft proposal and pursuit content with AI. I worked on the frontend people actually spend time in: streaming responses, multiple conversations, and all the small states in between.",
    meta: [
      { label: "Role", value: "Software Engineer II, OpenAsset" },
      { label: "Timeline", value: "2025 – 2026" },
      { label: "Team", value: "Cross-team: product design, backend, AI" },
      { label: "Stack", value: "React, TypeScript, GraphQL subscriptions, Apollo Client" },
    ],
    seo: {
      title: "ShredAI case study · Sejla Ali",
      description:
        "How Sejla Ali built a real-time, streaming, multi-chat AI interface for proposal writing, with an animated conceptual prototype.",
    },
    Preview: () => <ShredAIPreview />,
    overview: (
      <>
        Writing proposals is slow, repetitive, and high-stakes. ShredAI is an AI assistant that
        helps teams draft and refine proposal and pursuit content, and it reached 100+ customers. My
        work focused on the experience of working <em>with</em> the AI: asking, waiting, reading,
        refining, and coming back later.
      </>
    ),
    results: {
      label: "Results",
      intro:
        "ShredAI launched quickly and reached 100+ customers. Since then, the work has been steady improvement, shaped by client feedback.",
      points: [
        {
          title: "Clients asked for a way to stop a response",
          body: "The first version streamed answers but had no way to interrupt one. We added a stop button, so people can end a response while it's still streaming.",
        },
      ],
    },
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
      collaborated:
        "The initial build was a larger, cross-team effort. I worked closely with product design on how the experience should feel, and with the backend and AI teams on how responses reached the interface.",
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
            Most of the experience happens between “sent” and “done”. Each state got a clear visual:
            thinking, streaming, complete, and failed with a way to retry.
          </>
        ),
      },
    ],
    solution: {
      intro:
        "A short loop of the core interaction: picking a suggested prompt, watching the reply stream in, refining it, and starting a new conversation. It's an original recreation with fictional content, not the real product.",
    },
    technical: {
      stack: ["React", "TypeScript", "GraphQL subscriptions", "Apollo Client"],
      considerations: [
        {
          title: "Real-time UI state",
          body: "Keeping streamed text, message history, and the conversation list in sync as tokens arrive, without the UI flickering or jumping.",
        },
        {
          title: "Streaming delivery",
          body: "Responses reach the browser through GraphQL subscriptions over a WebSocket connection, and the interface renders each partial response as it arrives.",
        },
        {
          title: "Switching between conversations",
          body: "Each conversation has its own chat ID, and the interface switches between conversations by ID, so a response keeps its place when someone moves away and comes back.",
        },
      ],
    },
    reflection: {
      learned:
        "AI interfaces are mostly about trust and time. The model matters, but so does whether people can tell what is happening, recover when something goes wrong, and pick up where they left off.",
      next: "Give people more control after a response arrives, like refining one part of an answer instead of asking the whole question again.",
    },
  },
  {
    slug: "document-integrations",
    path: "/work/document-integrations",
    name: "Egnyte & SharePoint",
    headline: "Making document integrations easier to trust.",
    type: "Integrations, workflow design",
    theme: "bg-field-blue",
    cardSummary:
      "Bringing documents from Egnyte and SharePoint into ShredAI, so everything lives in one place. A story about clear setup steps, honest status, and feedback people can act on. In progress, not yet released.",
    summary:
      "Connecting two platforms sounds simple until you're the person doing it. These integrations will bring customers' Egnyte and SharePoint documents into ShredAI, and the work is about making setup and document access easy to understand.",
    meta: [
      { label: "Role", value: "Software Engineer II, OpenAsset" },
      { label: "Timeline", value: "In progress, not yet released" },
      { label: "Team", value: "Product designer, PM, two engineers" },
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
        Teams keep their documents in tools like Egnyte and SharePoint. These integrations will pull
        relevant documents from a customer's Egnyte or SharePoint site into ShredAI, so all of their
        documents live in one place. That only saves time if setup is understandable and people can
        tell what is actually connected.
      </>
    ),
    results: {
      label: "Where it stands",
      intro:
        "The integrations are still in progress and haven't been released, so there are no usage numbers yet. User research showed that many clients already keep their proposals and data in Egnyte or SharePoint, and are excited to use those documents with ShredAI.",
    },
    challenge: {
      intro:
        "Integrations fail quietly. The difficulty is rarely one screen; it's the gaps between steps.",
      points: [
        "Setup touches accounts, permissions, and folders that live in another system.",
        "Setup tends to happen once, so nobody builds up muscle memory for it.",
        "When something goes wrong, generic errors leave people guessing (and opening support tickets).",
        "After setup, people still need to know: is this connected, and what can I see?",
      ],
    },
    role: {
      owned: [
        "Co-own the engineering for the integrations end to end with one other engineer.",
        "Focus on setup steps, connection feedback, and how connected documents will show up in ShredAI.",
      ],
      collaborated:
        "A small team: a product designer, a product manager, another software engineer, and me. Between us, we own the whole piece of work.",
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
        body: "Sensible defaults speed things up, but people should still be able to see what is being connected and change it.",
      },
    ],
    solution: {
      intro:
        "A short loop of the setup flow: connecting a fictional document provider, choosing folders, syncing, and seeing what's connected. It shows the interaction pattern, not the real product or its implementation.",
    },
    technical: {
      stack: ["React", "TypeScript", "GraphQL", "Third-party APIs"],
      considerations: [
        {
          title: "Working with another system",
          body: "Bringing relevant documents in from Egnyte and SharePoint, where the structure and access rules are defined somewhere else.",
        },
        {
          title: "Status as a first-class state",
          body: "Modeling connection state explicitly so every screen can show the same, honest answer.",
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
      next: "Make connection health visible over time, so people notice a connection that needs attention before it affects their work.",
    },
  },
  {
    slug: "bulk-proposal-editing",
    path: "/work/bulk-proposal-editing",
    name: "Bulk proposal editing",
    headline: "Making proposal editing more efficient.",
    type: "Workflow design, UI engineering",
    theme: "bg-field-green",
    cardSummary:
      "Editing many proposal items at once without losing track. A balance of speed, clarity, and control, with a review step before anything changes.",
    summary:
      "Proposals are built from lots of small pieces, and the same edit often needs to happen in many places. This work made repetitive editing manageable without taking control away from people.",
    meta: [
      { label: "Role", value: "Software Engineer II, OpenAsset" },
      { label: "Timeline", value: "2026" },
      { label: "Team", value: "Small team, with product design" },
      { label: "Built with", value: "React, TypeScript, GraphQL, Claude Code" },
    ],
    seo: {
      title: "Bulk proposal editing case study · Sejla Ali",
      description:
        "How Sejla Ali approached bulk editing for large sets of proposal content: select, edit, review, and confirm. Includes a conceptual prototype.",
    },
    Preview: () => <BulkEditPreview />,
    overview: (
      <>
        Updating the same detail across dozens of proposal items, one at a time, is slow and easy to
        get wrong. I planned and shipped bulk editing for multiple proposals, so people can make the
        same change across many items at once.
      </>
    ),
    results: {
      label: "Results",
      intro: "What we've seen since release, as of December 2026:",
      points: [
        { title: "People keep using it", body: "Customers have continued to use the bulk editor." },
        {
          title: "Changes go through",
          body: "Every bulk edit applied so far has completed, with no partial or failed runs.",
        },
        {
          title: "It's useful for more than one kind of edit",
          body: "Customers have also used it to update metadata fields.",
        },
      ],
    },
    challenge: {
      intro:
        "Bulk actions are powerful, and that's exactly the problem: a mistake is also made in bulk.",
      points: [
        "Large sets of content are hard to scan, so it's easy to miss what's selected.",
        "Repetitive edits are tedious, but people still need to trust each change.",
        "Not all content edits the same way. Free text across many items is hard to change accurately, and hard to show clearly.",
        "Applying a change to many items needs clear progress and a clear result.",
      ],
    },
    role: {
      owned: [
        "Planned and shipped bulk editing for multiple proposals.",
        "Worked through which kinds of data could be edited in bulk, and how to show people what they were changing.",
        "Used Claude Code subagents to turn the plan into tickets and work them in parallel.",
      ],
      collaborated:
        "A small team, working closely with product design on how the workflow should feel.",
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
        title: "Scope to what can be edited well",
        body: "We only allowed specific data types to be edited in bulk. With a high volume of content, multi-item text edits were hard to make accurately, and hard to show when every item has different inputs. A narrower scope kept bulk edits trustworthy.",
      },
    ],
    solution: {
      intro:
        "A short loop of the bulk-editing workflow on fictional proposal content: select, edit together, review, apply. It demonstrates the interaction pattern, not the real product.",
    },
    technical: {
      stack: ["React", "TypeScript", "GraphQL", "Claude Code subagents"],
      considerations: [
        {
          title: "Selection state",
          body: "Keeping selection reliable across a large list, including select-all and partial selection.",
        },
        {
          title: "Rules per data type",
          body: "Deciding which fields can be edited in bulk, and giving each one the right control.",
        },
        {
          title: "Building with subagents",
          body: "After planning the feature, I used Claude subagents to generate tickets and work them in parallel, an AI-assisted way to build something with many moving parts.",
        },
      ],
    },
    reflection: {
      learned:
        "Speed only feels good when people stay in control. Deciding what not to allow in bulk mattered as much as the bulk action itself.",
      next: "Carefully expand which data types can be edited in bulk, guided by how people actually use it.",
    },
  },
];

export function getCaseStudy(slug: CaseStudySlug): { study: CaseStudy; next: CaseStudy } {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  if (index === -1) throw new Error(`Unknown case study: ${slug}`);
  return { study: caseStudies[index]!, next: caseStudies[(index + 1) % caseStudies.length]! };
}
