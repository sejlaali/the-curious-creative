import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { CaseStudy } from "@/content/case-studies";
import { shareTags } from "@/lib/share";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "results", label: "Results" },
  { id: "challenge", label: "The challenge" },
  { id: "role", label: "My role" },
  { id: "thinking", label: "Thinking through the problem" },
  { id: "solution", label: "The solution" },
  { id: "technical", label: "Technical approach" },
  { id: "reflection", label: "Reflection" },
] as const;

type SectionId = (typeof sections)[number]["id"];

export function caseStudyHead(study: CaseStudy) {
  return {
    meta: [
      { title: study.seo.title },
      { name: "description", content: study.seo.description },
      { property: "og:title", content: study.seo.title },
      { property: "og:description", content: study.seo.description },
      { property: "og:type", content: "article" },
      ...shareTags(study.path),
      { name: "twitter:title", content: study.seo.title },
      { name: "twitter:description", content: study.seo.description },
    ],
  };
}

function Section({
  id,
  label = sections.find((section) => section.id === id)?.label,
  children,
}: {
  id: SectionId;
  label?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-6 border-t border-border py-10 md:py-14"
      aria-labelledby={`${id}-heading`}
    >
      <div className="grid gap-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
        <h2 id={`${id}-heading`} className="font-semibold leading-snug">
          {label}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-2xl text-xl leading-snug tracking-[-0.015em] md:text-2xl">{children}</p>
  );
}

function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-2xl text-base leading-relaxed ${className}`}>{children}</p>;
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 marker:text-muted-foreground first:mt-0">
      {items.map((item, index) => (
        <li key={index} className="text-base leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PrototypeFrame({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-md border border-border bg-card">
      <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border px-4 py-3 text-[13px]">
        <span className="font-medium">{name}, conceptual prototype</span>
        <span className="text-muted-foreground">
          Recreated for this portfolio with fictional data
        </span>
      </figcaption>
      <div className="min-h-[22rem]">{children}</div>
    </figure>
  );
}

function PrototypePlaceholder({ study }: { study: CaseStudy }) {
  const { Preview } = study;
  return (
    <div>
      <div className={`flex min-h-[22rem] justify-center px-6 pt-10 ${study.theme}`}>
        <Preview />
      </div>
      <p className="px-4 py-3 text-sm text-muted-foreground">
        The interactive prototype is on its way. This preview shows the idea.
      </p>
    </div>
  );
}

export function CaseStudyPage({
  study,
  next,
  prototype,
}: {
  study: CaseStudy;
  next: CaseStudy;
  prototype?: ReactNode;
}) {
  const { Preview: NextPreview } = next;

  return (
    <main className="mx-auto max-w-[76rem] px-5 sm:px-8">
      <nav
        className="flex items-baseline justify-between gap-4 py-6"
        aria-label="Case study navigation"
      >
        <Link to="/" className="font-semibold">
          Sejla Ali
        </Link>
        <Link to="/" hash="work" className="text-[15px] hover:text-primary">
          All work
        </Link>
      </nav>

      <header className="pb-12 pt-10 md:pt-16">
        <p className="text-muted-foreground">
          {study.name}. {study.type}
        </p>
        <h1 className="mt-4 max-w-5xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
          {study.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {study.summary}
        </p>
        <div
          className={`mt-12 flex min-h-80 justify-center overflow-hidden rounded-md px-6 pt-12 md:min-h-[22rem] ${study.theme}`}
        >
          <study.Preview />
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 pb-12 md:grid-cols-4">
        {study.meta.map((item) => (
          <div key={item.label}>
            <dt className="text-sm text-muted-foreground">{item.label}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block" aria-label="On this page">
          <ol className="sticky top-0 space-y-3 border-t border-border pt-14 text-sm">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-muted-foreground hover:text-foreground">
                  {section.id === "results" ? study.results.label : section.label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article>
          <Section id="overview">
            <Lead>{study.overview}</Lead>
          </Section>

          <Section id="results" label={study.results.label}>
            <Body>{study.results.intro}</Body>
            {study.results.points && (
              <Bullets
                items={study.results.points.map((point) => (
                  <>
                    <span className="font-medium text-foreground">{point.title}.</span> {point.body}
                  </>
                ))}
              />
            )}
          </Section>

          <Section id="challenge">
            <Body>{study.challenge.intro}</Body>
            <Bullets items={study.challenge.points} />
          </Section>

          <Section id="role">
            <Bullets items={study.role.owned} />
            <Body className="mt-6">{study.role.collaborated}</Body>
          </Section>

          <Section id="thinking">
            <Bullets
              items={study.decisions.map((decision) => (
                <>
                  <span className="font-medium text-foreground">{decision.title}.</span>{" "}
                  {decision.body}
                </>
              ))}
            />
          </Section>

          <Section id="solution">
            <Body>{study.solution.intro}</Body>
            <div className="mt-8">
              <PrototypeFrame name={study.name}>
                {prototype ?? <PrototypePlaceholder study={study} />}
              </PrototypeFrame>
            </div>
          </Section>

          <Section id="technical">
            <p className="max-w-2xl text-sm text-muted-foreground">
              {study.technical.stack.join(", ")}
            </p>
            <Bullets
              items={study.technical.considerations.map((item) => (
                <>
                  <span className="font-medium text-foreground">{item.title}.</span> {item.body}
                </>
              ))}
            />
          </Section>

          <Section id="reflection">
            <Lead>{study.reflection.learned}</Lead>
            <Body className="mt-6">
              <span className="font-medium text-foreground">Next time:</span>{" "}
              {study.reflection.next}
            </Body>
          </Section>
        </article>
      </div>

      <section className="mt-10 border-t border-foreground pt-8" aria-labelledby="next-heading">
        <Link
          to={next.path}
          className="group grid gap-6 md:grid-cols-[1fr_1.35fr] md:gap-10 lg:gap-14"
        >
          <div>
            <p className="text-[15px] text-muted-foreground">Next case study</p>
            <h2
              id="next-heading"
              className="mt-1 text-2xl font-semibold tracking-[-0.02em] md:text-3xl"
            >
              {next.name}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed">{next.cardSummary}</p>
            <span className="text-link mt-6 inline-block font-medium">Read the case study</span>
          </div>
          <div
            className={`flex min-h-72 justify-center overflow-hidden rounded-md px-6 pt-10 ${next.theme}`}
          >
            <NextPreview />
          </div>
        </Link>

        <footer className="mt-20 flex flex-col justify-between gap-2 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Sejla Ali</p>
          <Link to="/" className="text-link self-start">
            Back to home
          </Link>
        </footer>
      </section>
    </main>
  );
}
