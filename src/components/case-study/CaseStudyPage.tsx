import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { CaseStudy } from "@/content/case-studies";

const sections = [
  { id: "overview", label: "Overview" },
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
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: study.seo.title },
      { name: "twitter:description", content: study.seo.description },
    ],
  };
}

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const index = sections.findIndex((section) => section.id === id);
  const label = sections[index]?.label;
  return (
    <section id={id} className="scroll-reveal scroll-mt-8 border-t border-foreground/15 py-12 md:py-16" aria-labelledby={`${id}-heading`}>
      <div className="grid gap-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
        <div className="flex items-baseline gap-3 md:block">
          <span className="text-xs tabular-nums text-primary">0{index + 1}</span>
          <h2 id={`${id}-heading`} className="font-display text-sm font-medium tracking-[-0.01em] md:mt-2">
            {label}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="max-w-2xl font-display text-xl leading-snug tracking-[-0.025em] md:text-2xl">{children}</p>;
}

export function PrototypeFrame({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-[2rem] border border-foreground/10 bg-card shadow-elegant">
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-5 py-3.5 text-xs">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        </span>
        <span className="font-medium">{name} · conceptual prototype</span>
        <span className="ml-auto rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">Recreated for this portfolio · fictional data</span>
      </figcaption>
      <div className="min-h-[22rem]">{children}</div>
    </figure>
  );
}

function PrototypePlaceholder({ study }: { study: CaseStudy }) {
  const { Preview } = study;
  return (
    <div className={`grid min-h-[22rem] place-items-center px-6 py-10 ${study.theme}`}>
      <div className="w-full">
        <Preview />
        <p className="mx-auto mt-4 max-w-sm text-center text-sm text-muted-foreground">The interactive prototype is on its way. This preview shows the idea.</p>
      </div>
    </div>
  );
}

export function CaseStudyPage({ study, next, prototype }: { study: CaseStudy; next: CaseStudy; prototype?: ReactNode }) {
  const { Preview: NextPreview } = next;

  return (
    <main className="mx-auto max-w-[80rem] px-5 text-foreground sm:px-8 lg:px-12">
      <nav className="flex items-center justify-between gap-4 py-6 text-sm" aria-label="Case study navigation">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-base font-semibold tracking-[-0.03em]">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden />
          sejla ali
        </Link>
        <Link to="/" hash="work" className="group flex items-center gap-2 rounded-full border border-border bg-card/75 px-4 py-2.5 text-xs font-medium shadow-sm backdrop-blur-md transition-colors hover:bg-muted">
          <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">←</span> All work
        </Link>
      </nav>

      <header className="grid items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-24">
        <div>
          <p className="hero-line flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
            <span className="text-primary">Case study {study.number}</span>
            <span aria-hidden>·</span>
            <span>{study.type}</span>
          </p>
          <p className="hero-line mt-6 font-serif text-2xl italic md:text-3xl">{study.name}</p>
          <h1 className="hero-line mt-3 max-w-2xl font-display text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            {study.headline.before}
            <em className="font-serif font-normal italic tracking-[-0.02em] text-primary">{study.headline.emphasis}</em>
            {study.headline.after}
          </h1>
          <p className="hero-line mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{study.summary}</p>
        </div>
        <div className={`hero-image flex min-h-80 items-center justify-center overflow-hidden rounded-[2rem] border border-foreground/5 px-8 ${study.theme}`}>
          <study.Preview />
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-foreground/15 py-8 md:grid-cols-4">
        {study.meta.map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{item.label}</dt>
            <dd className="mt-2 text-sm leading-relaxed">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block" aria-label="On this page">
          <ol className="sticky top-8 space-y-1 border-t border-foreground/15 pt-12 text-xs">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="flex gap-3 rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  <span className="tabular-nums text-primary">0{index + 1}</span>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article>
          <Section id="overview">
            <Lead>{study.overview}</Lead>
          </Section>

          <Section id="challenge">
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{study.challenge.intro}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {study.challenge.points.map((point, index) => (
                <li key={index} className="rounded-[1.5rem] border border-border bg-card/70 p-5 text-sm leading-relaxed">
                  <span className="mb-3 block font-serif text-2xl italic text-primary">{String.fromCharCode(97 + index)}.</span>
                  {point}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="role">
            <ul className="max-w-2xl space-y-4">
              {study.role.owned.map((item, index) => (
                <li key={index} className="flex gap-4 text-base leading-relaxed">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-2xl rounded-[1.5rem] bg-muted p-5 text-sm leading-relaxed text-muted-foreground">
              <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-foreground">Collaboration</span>
              {study.role.collaborated}
            </p>
          </Section>

          <Section id="thinking">
            <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
              {study.decisions.map((decision, index) => (
                <div key={decision.title} className="border-t border-foreground/15 pt-5">
                  <span className="text-xs text-primary">Decision {index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-medium tracking-[-0.02em]">{decision.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{decision.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="solution">
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{study.solution.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="What the prototype demonstrates">
              {study.solution.demonstrates.map((item) => (
                <li key={item} className="rounded-full border border-border bg-card/60 px-3.5 py-2 text-xs text-muted-foreground">{item}</li>
              ))}
            </ul>
            <div className="mt-8">
              <PrototypeFrame name={study.name}>{prototype ?? <PrototypePlaceholder study={study} />}</PrototypeFrame>
            </div>
          </Section>

          <Section id="technical">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {study.technical.stack.map((tech) => (
                <li key={tech} className="rounded-full bg-foreground px-3.5 py-2 text-xs text-background">{tech}</li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {study.technical.considerations.map((item) => (
                <div key={item.title} className="rounded-[1.5rem] border border-border bg-card/70 p-5">
                  <h3 className="font-display text-base font-medium tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="reflection">
            <Lead>{study.reflection.learned}</Lead>
            <div className="mt-8 max-w-2xl rounded-[1.5rem] border border-dashed border-foreground/20 p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">What I'd do next</p>
              <p className="mt-2 text-sm leading-relaxed">{study.reflection.next}</p>
            </div>
          </Section>
        </article>
      </div>

      <section className="scroll-reveal pb-10 pt-16 md:pt-24" aria-labelledby="next-heading">
        <Link to={next.path} className={`project-card group grid overflow-hidden rounded-[2rem] border border-foreground/5 md:grid-cols-[1fr_0.9fr] md:items-center ${next.theme}`}>
          <div className="p-7 sm:p-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Next case study · {next.number}</p>
            <h2 id="next-heading" className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{next.name}</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{next.cardSummary}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              Explore case study <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
          <div className="flex min-h-64 items-center justify-center px-8">
            <NextPreview />
          </div>
        </Link>

        <footer className="mt-14 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Sejla Ali · Prototypes are original recreations with fictional data.</p>
          <Link to="/" className="link-underline self-start">← Back to home</Link>
        </footer>
      </section>
    </main>
  );
}
