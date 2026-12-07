import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sejla — Portfolio & Scrapbook" },
      { name: "description", content: "Sejla Ali, NYC software engineer: resume, projects and interests, in scrapbook form." },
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
  { emoji: "✈️", title: "Traveling", text: "Passport stamps > souvenirs.", bg: "bg-pink", rot: "-rotate-3" },
  { emoji: "🏋️", title: "Fitness", text: "Lifting heavy, sweating happily.", bg: "bg-mint", rot: "rotate-2" },
  { emoji: "🎶", title: "Music", text: "Always a playlist for the moment.", bg: "bg-secondary", rot: "-rotate-1" },
];

function Index() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 text-foreground">
      {/* Cover */}
      <header className="relative grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-hand text-3xl text-primary">hi there, welcome to my</p>
          <h1 className="font-display text-6xl font-black leading-none md:text-8xl">
            scrap<span className="inline-block -rotate-6 bg-secondary px-2">book</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            I'm <strong>Sejla Ali</strong>, a New York software engineer who went from support desk to
            building AI-powered tools people actually use.
          </p>
          <nav className="mt-8 flex flex-wrap gap-3 font-hand text-2xl">
            {[["#resume", "resume"], ["#interests", "interests"], ["#contact", "say hi"]].map(([href, label], i) => (
              <a key={href} href={href} className={`paper wiggle px-4 py-1 ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
                {label} →
              </a>
            ))}
          </nav>
        </div>
        <div className="paper tape wiggle mx-auto w-64 rotate-3 p-3 pb-10">
          <div className="flex aspect-square items-center justify-center bg-muted font-display text-8xl font-black text-primary">
            S
          </div>
          <p className="mt-3 text-center font-hand text-2xl">me, probably shipping 🚀</p>
        </div>
      </header>

      {/* Resume */}
      <section id="resume" className="mt-24">
        <h2 className="font-display text-4xl font-black">
          the <span className="text-primary underline decoration-wavy underline-offset-8">resume</span> part
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-[1.6fr_1fr]">
          <div className="paper tape lined -rotate-1 p-8">
            <ol className="space-y-7">
              {jobs.map((j) => (
                <li key={j.role}>
                  <p className="font-hand text-xl text-primary">{j.years}</p>
                  <h3 className="font-display text-2xl font-semibold">{j.role}</h3>
                  <p className="text-muted-foreground">@ {j.place}</p>
                  <p className="mt-1">{j.note}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-8">
            <div className="paper rotate-2 bg-mint p-6">
              <h3 className="font-hand text-3xl">things I'm good at</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.map((s, i) => (
                  <li key={s} className={`border-[1.5px] border-border bg-card px-2 py-0.5 text-sm ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="paper -rotate-2 bg-secondary p-6 font-hand text-2xl leading-snug">
              support-first engineer: I turn fuzzy user problems into tools that get adopted.
              <span className="mt-2 block text-lg">7 years @ OpenAsset ✦ NYC ↔ London</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section id="interests" className="mt-24">
        <h2 className="font-display text-4xl font-black">
          stuff I <span className="inline-block rotate-3 bg-pink px-2">love</span>
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((it) => (
            <div key={it.title} className={`paper tape wiggle p-5 pt-8 ${it.bg} ${it.rot}`}>
              <div className="text-5xl">{it.emoji}</div>
              <h3 className="mt-3 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-1 font-hand text-2xl leading-tight">{it.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mt-24 mb-10 text-center">
        <div className="paper tape mx-auto max-w-lg -rotate-1 p-10">
          <p className="font-hand text-3xl text-primary">psst…</p>
          <h2 className="font-display text-4xl font-black">let's make something</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href="mailto:sejlaali@gmail.com" className="wiggle inline-block -rotate-2 bg-primary px-6 py-3 text-primary-foreground">
              sejlaali@gmail.com
            </a>
            <a href="https://linkedin.com/in/sejlaali" target="_blank" rel="noreferrer" className="paper wiggle inline-block rotate-2 px-6 py-3">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <p className="mt-10 font-hand text-xl text-muted-foreground">glued together with love ✂️</p>
      </section>
    </main>
  );
}
