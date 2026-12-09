import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1800&q=85";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sejla Ali — Software Engineer, New York" },
      {
        name: "description",
        content:
          "Sejla Ali is a New York software engineer building thoughtful AI products, digital experiences and tools with tangible impact.",
      },
      { property: "og:title", content: "Sejla Ali — Software Engineer, New York" },
      {
        property: "og:description",
        content:
          "Thoughtful software. Tangible impact. Explore Sejla's work, experience and life beyond the screen.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const jobs = [
  {
    years: "2024 — now",
    role: "Software Engineer II",
    place: "OpenAsset, NYC",
    note: "Built the real-time streaming chat for ShredAI (100+ customers) and AI review workflows that cut manual review time by 50%. Mentoring 2 junior engineers.",
  },
  {
    years: "2025 — now",
    role: "Freelance Web Engineer",
    place: "New York",
    note: "Built heartsharedesigns.com for a student-run program and launched Ash & Co.'s first online store.",
  },
  {
    years: "2020 — 2024",
    role: "Software Engineer",
    place: "OpenAsset",
    note: "Admin tools, D3 metrics dashboards, and a faster Next.js + GraphQL app.",
  },
  {
    years: "2019 — 2020",
    role: "Support Engineer",
    place: "OpenAsset",
    note: "Solved tricky tickets with SQL and wrote scripts that saved 5 hours a week.",
  },
  {
    years: "2017 & 2019",
    role: "B.A. Political Science · SE Immersive",
    place: "Hunter College (CUNY) · General Assembly",
    note: "From politics to programming.",
  },
];

const projects = [
  {
    number: "01",
    title: "ShredAI",
    type: "AI product · OpenAsset",
    description:
      "Real-time streaming chat and AI review workflows that turn a manual process into a faster, clearer experience.",
    result: "50% less manual review time",
  },
  {
    number: "02",
    title: "Heartshare Designs",
    type: "Web · Freelance",
    description:
      "A new digital home for a student-run program, designed and built end to end with a focus on clarity and access.",
    result: "Design + development",
    href: "https://heartsharedesigns.com",
  },
  {
    number: "03",
    title: "Ash & Co.",
    type: "E-commerce · Freelance",
    description:
      "The brand's first online store, bringing an established local business into a new digital chapter.",
    result: "First online store",
  },
];

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "GraphQL",
  "SQL",
  "LLM interfaces",
  "Streaming chat UI",
  "Claude Code agents",
  "Shopify",
  "Docker",
  "Mixpanel",
];

const interests = [
  {
    title: "Traveling",
    text: "New cities, local food markets, and taking the long way around.",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=85",
    alt: "A map, travel bag and guides laid out for a trip",
    className: "md:col-span-7",
    imageClassName: "aspect-[4/3]",
  },
  {
    title: "Fitness",
    text: "Strength training, consistency, and the discipline that follows me back to work.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    alt: "A quiet, light-filled gym with strength training equipment",
    className: "md:col-span-5 md:mt-24",
    imageClassName: "aspect-[4/5]",
  },
  {
    title: "Music",
    text: "Always on—sometimes the focus, sometimes the reset.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=85",
    alt: "A musician performing with a guitar on stage",
    className: "md:col-span-8 md:col-start-4 md:mt-8",
    imageClassName: "aspect-[16/10]",
  },
];

const stats = [
  { value: "07+", label: "Years in tech" },
  { value: "100+", label: "ShredAI customers" },
  { value: "02", label: "Engineers mentored" },
];

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-primary"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <ScrollProgress />

      <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/90 px-5 py-5 backdrop-blur-md md:px-10">
        <a href="#top" className="font-display text-lg font-bold uppercase tracking-[-0.04em]">
          Sejla Ali<span className="text-primary">.</span>
        </a>
        <div className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground sm:flex">
          <a href="#work" className="transition-colors hover:text-primary">Work</a>
          <a href="#experience" className="transition-colors hover:text-primary">Experience</a>
          <a href="#interests" className="transition-colors hover:text-primary">Interests</a>
        </div>
        <a
          href="#contact"
          className="border-b border-foreground pb-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-primary hover:text-primary"
        >
          Let's talk <span aria-hidden>↘</span>
        </a>
      </nav>

      <header id="top" className="px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16">
        <div className="mb-10 flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.24em] text-muted-foreground md:mb-14">
          <p>Software Engineer · New York</p>
          <p className="hidden sm:block">Portfolio / {new Date().getFullYear()}</p>
        </div>

        <h1 className="hero-title font-display font-semibold uppercase tracking-[-0.065em]">
          <span className="hero-line block">Software</span>
          <span className="hero-line block">
            with a <em className="font-serif font-normal normal-case italic tracking-normal text-primary">human</em>
          </span>
          <span className="hero-line block">point of view.</span>
        </h1>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          <div className="hero-image relative overflow-hidden md:col-span-7">
            <img
              src={HERO_IMAGE}
              alt="Geometric white concrete architecture against a clear sky"
              className="aspect-[16/10] h-full w-full object-cover grayscale transition duration-700 hover:scale-[1.02] hover:grayscale-0 motion-reduce:transition-none motion-reduce:hover:scale-100"
            />
            <div className="absolute bottom-0 left-0 flex w-full items-end justify-between bg-gradient-to-t from-foreground/60 to-transparent px-5 pb-4 pt-16 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-background">
              <span>New York, NY</span>
              <span>40.7128° N · 74.0060° W</span>
            </div>
          </div>

          <div className="flex flex-col justify-between md:col-span-4 md:col-start-9">
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              Seven years at OpenAsset, from Support Engineer to Software Engineer II. I turn ambiguous problems into
              thoughtful products people actually want to use.
            </p>
            <div className="mt-12 grid grid-cols-3 border-y border-border py-6 md:mt-16">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold tracking-[-0.05em] text-primary md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 max-w-20 text-[0.6rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="#work"
              className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-primary"
            >
              Explore selected work <span aria-hidden className="text-xl">↓</span>
            </a>
          </div>
        </div>
      </header>

      <div className="overflow-hidden border-y border-border bg-secondary/35 py-4" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Software engineering", "AI-powered products", "Internal tooling", "Support-first", "New York"].map(
              (text) => (
                <span key={`${k}-${text}`}>
                  {text} <span className="ml-10 text-primary">✳</span>
                </span>
              ),
            ),
          )}
        </div>
      </div>

      <section id="work" className="scroll-reveal px-5 py-24 md:px-10 md:py-36">
        <div className="mb-14 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground md:col-span-3">
            01 / Selected work
          </p>
          <h2 className="font-display text-5xl font-semibold uppercase leading-[0.95] tracking-[-0.05em] md:col-span-7 md:text-7xl">
            Work that <em className="font-serif font-normal normal-case italic tracking-normal text-primary">earns</em>
            <br />its keep.
          </h2>
        </div>

        <div className="border-t border-foreground">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group grid gap-6 border-b border-border py-10 transition-colors hover:bg-secondary/30 md:grid-cols-12 md:gap-8 md:py-12"
            >
              <p className="font-serif text-3xl italic text-primary md:col-span-1">{project.number}</p>
              <div className="md:col-span-5">
                <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {project.type}
                </p>
                <h3 className="font-display text-4xl font-semibold uppercase tracking-[-0.05em] md:text-5xl">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-col justify-between md:col-span-4">
                <p className="leading-relaxed text-muted-foreground">{project.description}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">{project.result}</p>
              </div>
              <div className="flex items-end md:col-span-2 md:justify-end">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 border-b border-foreground pb-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-primary hover:text-primary"
                  >
                    Visit site <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <span aria-hidden className="text-4xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="scroll-reveal border-y border-border bg-card px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">02 / Experience</p>
              <h2 className="mt-8 font-display text-5xl font-semibold uppercase leading-[0.95] tracking-[-0.05em] md:text-6xl">
                The road<br />
                <em className="font-serif font-normal normal-case italic tracking-normal text-primary">here.</em>
              </h2>
              <p className="mt-8 max-w-xs leading-relaxed text-muted-foreground">
                A support-first path into engineering: understand the person, then solve the problem.
              </p>
            </div>
          </div>

          <div className="md:col-span-8">
            <ol className="border-t border-foreground">
              {jobs.map((job) => (
                <li key={job.role} className="grid gap-4 border-b border-border py-8 md:grid-cols-[9rem_1fr] md:py-10">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{job.years}</p>
                  <div>
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.035em] md:text-3xl">
                      {job.role}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-primary">{job.place}</p>
                    <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{job.note}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-14">
              <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">Toolkit</h3>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4">
                {skills.map((skill) => (
                  <span key={skill} className="text-sm font-medium uppercase tracking-[0.06em]">
                    {skill} <span className="ml-5 text-primary">/</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="interests" className="scroll-reveal px-5 py-24 md:px-10 md:py-36">
        <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground md:col-span-3">
            03 / Beyond work
          </p>
          <h2 className="font-display text-6xl font-semibold uppercase leading-[0.85] tracking-[-0.06em] md:col-span-6 md:text-8xl">
            Off<br />
            <em className="font-serif font-normal normal-case italic tracking-normal text-primary">duty.</em>
          </h2>
          <p className="max-w-xs leading-relaxed text-muted-foreground md:col-span-3">
            A few things that keep me curious, grounded and moving.
          </p>
        </div>

        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          {interests.map((interest, index) => (
            <article key={interest.title} className={`group ${interest.className}`}>
              <div className={`overflow-hidden bg-muted ${interest.imageClassName}`}>
                <img
                  src={interest.image}
                  alt={interest.alt}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.035] group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="mt-5 flex items-start gap-5 border-t border-foreground pt-5">
                <p className="font-serif text-2xl italic text-primary">0{index + 1}</p>
                <div>
                  <h3 className="font-display text-3xl font-semibold uppercase tracking-[-0.04em]">{interest.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">{interest.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-foreground px-5 pb-8 pt-24 text-background md:px-10 md:pt-36">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-background/60">04 / Contact</p>
        <h2 className="mt-12 font-display text-[clamp(2.75rem,10vw,10rem)] font-semibold uppercase leading-[0.85] tracking-[-0.065em]">
          Have a good<br />problem?<br />
          <em className="font-serif font-normal normal-case italic tracking-normal text-secondary">Let's talk.</em>
        </h2>

        <div className="mt-16 flex flex-col gap-8 border-t border-background/25 pt-8 md:mt-24 md:flex-row md:items-center md:justify-between">
          <a
            href="mailto:sejlaali@gmail.com"
            className="break-words font-display text-2xl font-semibold tracking-[-0.04em] transition-colors hover:text-secondary md:text-4xl"
          >
            sejlaali@gmail.com <span aria-hidden>↗</span>
          </a>
          <a
            href="https://linkedin.com/in/sejlaali"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-6 border border-background/40 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-background hover:text-foreground"
          >
            LinkedIn <span aria-hidden>↗</span>
          </a>
        </div>

        <footer className="mt-24 flex items-center justify-between border-t border-background/15 pt-6 text-[0.65rem] uppercase tracking-[0.16em] text-background/50">
          <p>© {new Date().getFullYear()} Sejla Ali</p>
          <a href="#top" className="transition-colors hover:text-background">Back to top ↑</a>
        </footer>
      </section>
    </main>
  );
}
