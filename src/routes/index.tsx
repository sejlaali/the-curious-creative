import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sejla Ali — Software Engineer" },
      { name: "description", content: "Sejla Ali, NYC software engineer: resume, projects and interests." },
    ],
  }),
  component: Index,
});

const jobs = [
  { years: "2024 — now", role: "Software Engineer II", place: "OpenAsset, NYC", note: "Built the real-time streaming chat for ShredAI (100+ customers) and AI review workflows that cut manual review time by 50%. Mentoring 2 junior engineers." },
  { years: "2025 — now", role: "Freelance Web Engineer", place: "New York", note: "Built heartsharedesigns.com for a student-run program and launched Ash & Co.'s first online store." },
  { years: "2020 — 2024", role: "Software Engineer", place: "OpenAsset", note: "Admin tools, D3 metrics dashboards, and a faster Next.js + GraphQL app." },
  { years: "2019 — 2020", role: "Support Engineer", place: "OpenAsset", note: "Solved tricky tickets with SQL and wrote scripts that saved 5 hours a week." },
  { years: "2017 & 2019", role: "B.A. Political Science · SE Immersive", place: "Hunter College (CUNY) · General Assembly", note: "From politics to programming." },
];

const skills = ["TypeScript", "React", "Next.js", "Node.js", "GraphQL", "SQL", "LLM interfaces", "Streaming chat UI", "Claude Code agents", "Shopify", "Docker", "Mixpanel"];

const interests = [
  { title: "Traveling", text: "Collecting cities, food markets and long walks with no plan." },
  { title: "Fitness", text: "Strength training keeps me grounded and disciplined." },
  { title: "Music", text: "There is always a playlist for the moment, and the work." },
];

function Index() {
  return (
    <main className="mx-auto max-w-6xl px-6 text-foreground md:px-10">
      <nav className="flex items-center justify-between border-b border-border py-6 text-sm">
        <span className="font-display text-lg font-semibold uppercase tracking-wide">Sejla Ali</span>
        <div className="flex gap-6 text-muted-foreground">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#interests" className="hover:text-foreground">Interests</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
      </nav>

      <header className="py-24 md:py-36">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Software Engineer · New York</p>
        <h1 className="mt-8 max-w-5xl font-display text-5xl font-semibold uppercase leading-[0.98] tracking-tight md:text-7xl">
          I build thoughtful software, from <span className="text-primary">AI-powered</span> products to the tools teams rely on.
        </h1>
        <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Seven years at OpenAsset, from Support Engineer to Software Engineer II. A support-first approach: turning
          ambiguous problems into solutions people actually adopt.
        </p>
      </header>

      <div className="-mx-6 overflow-hidden border-y border-border py-4 md:-mx-10" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Software engineering", "AI-powered products", "Internal tooling", "Support-first", "New York"].map((t) => (
              <span key={`${k}-${t}`}>{t} <span className="ml-10 text-primary">•</span></span>
            )),
          )}
        </div>
      </div>

      <section id="work" className="grid gap-12 py-20 md:grid-cols-[1fr_2.5fr]">
        <h2 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Experience</h2>
        <div>
          <ol className="divide-y divide-border">
            {jobs.map((j) => (
              <li key={j.role} className="grid gap-2 py-8 first:pt-0 md:grid-cols-[10rem_1fr]">
                <p className="text-sm text-muted-foreground">{j.years}</p>
                <div>
                  <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">{j.role}</h3>
                  <p className="mt-1 text-sm text-primary">{j.place}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{j.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Toolkit</h3>
            <p className="mt-4 max-w-2xl leading-loose">{skills.join("  ·  ")}</p>
          </div>
        </div>
      </section>

      <section id="interests" className="grid gap-12 border-t border-border py-20 md:grid-cols-[1fr_2.5fr]">
        <h2 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Beyond work</h2>
        <div className="grid gap-10 sm:grid-cols-3">
          {interests.map((it, i) => (
            <div key={it.title}>
              <p className="font-display text-4xl font-semibold text-primary">0{i + 1}</p>
              <h3 className="mt-4 font-display text-xl font-semibold uppercase">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-border py-24 md:py-32">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Contact</p>
        <a href="mailto:sejlaali@gmail.com" className="mt-6 block font-display text-4xl font-semibold uppercase tracking-tight transition-colors hover:text-primary md:text-6xl">
          sejlaali@gmail.com <span aria-hidden>→</span>
        </a>
        <a href="https://linkedin.com/in/sejlaali" target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
          LinkedIn
        </a>
      </section>

      <footer className="border-t border-border py-8 text-xs text-muted-foreground">© {new Date().getFullYear()} Sejla Ali</footer>
    </main>
  );
}
