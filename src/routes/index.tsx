import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import resumeAsset from "@/assets/Sejla_Ali_Resume.pdf.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sejla Ali · UI & Product Engineer, New York" },
      {
        name: "description",
        content:
          "Sejla Ali is a New York UI and product engineer building human-centered AI interfaces and turning manual workflows into usable digital products.",
      },
      { property: "og:title", content: "Sejla Ali · UI & Product Engineer, New York" },
      {
        property: "og:description",
        content: "The interface, the workflow, and the outcome. Explore Sejla's UI engineering work and product perspective.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const jobs = [
  {
    years: "2024 to now",
    role: "Software Engineer II",
    place: "OpenAsset, NYC",
    note: "Built the real-time streaming chat UI for ShredAI (100+ customers). Created Claude Code workflows, with custom skills and subagents, that 3 engineers adopted, cutting manual review time by 50%. Shipped bulk proposal editing using parallel AI agents. Mentoring 2 junior engineers.",
  },
  {
    years: "2025 to now",
    role: "Freelance Web Engineer",
    place: "New York",
    note: "Build Shopify stores and POS setups for small businesses and nonprofits, taking clients from manual orders to full online sales.",
  },
  {
    years: "2020 to 2024",
    role: "Software Engineer",
    place: "OpenAsset",
    note: "Led a design-system refactor in Storybook, built D3 system-metrics dashboards, and shipped a Next.js and GraphQL app. Also delivered localization, user management feature across the platform.",
  },
  {
    years: "2019 to 2020",
    role: "Support Engineer",
    place: "OpenAsset",
    note: "Wrote internal scripts that saved the support team 5 hours a week, which got me promoted into engineering within a year.",
  },
  {
    years: "2017 & 2019",
    role: "B.A. Political Science · Software Engineering Immersive",
    place: "Hunter College (CUNY) · General Assembly",
    note: "From politics to programming.",
  },
];

const projects = [
  {
    title: "ShredAI",
    type: "AI product · UI engineering",
    description: "A real-time streaming chat UI for an AI assistant used by 100+ customers.",
    href: "https://openasset.com/platform/shred",
    theme: "bg-blush",
  },
  {
    title: "Heartshare Designs",
    type: "Shopify · E-commerce",
    description: "From in-person sales and hand-tracked orders to a full online store for a student-run vocational program.",
    href: "https://heartsharedesigns.com",
    theme: "bg-secondary",
  },
  {
    title: "Ash & Co.",
    type: "E-commerce · Web engineering",
    description: "A first website and online store for a business that was taking every order by hand.",
    href: "https://shopashandco.org/",
    theme: "bg-accent",
  },
];

const skills = ["TypeScript", "React", "Next.js", "Node.js", "GraphQL", "SQL", "LLM interfaces", "Streaming UI", "Claude Code", "Shopify", "Docker", "Mixpanel"];

const principles = [
  { number: "01", title: "Understand the friction", text: "Start with what the person is trying to do and where the current experience gets in their way." },
  { number: "02", title: "Talk through the workflow", text: "Map the steps, discuss the trade-offs, and make the why clear before choosing the interface." },
  { number: "03", title: "Build the interaction", text: "Turn product intent into a working UI, including the in-between states that make it feel considered." },
  { number: "04", title: "Look at the result", text: "Use what happens after release to learn what helped and decide what needs another iteration." },
];

function statusFor(hour: number) {
  if (hour >= 6 && hour < 9) return "probably at the gym";
  if (hour >= 9 && hour < 18) return "probably shipping something";
  if (hour >= 18 && hour < 23) return "music on, off duty";
  return "probably asleep";
}

const interests = [
  {
    title: "Traveling",
    text: "New cities, local food markets, and taking the long way around.",
    places: ["Thailand", "South Korea", "Croatia", "Guyana", "Czech Republic", "Portugal", "Iceland"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=700&q=80",
    alt: "A traveler looking at a map",
  },
  {
    title: "Fitness",
    text: "Strength training and the discipline that follows me back to work.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80",
    alt: "A bright, modern strength-training gym",
  },
  {
    title: "Music",
    text: "Always on. Sometimes the focus, sometimes the reset.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=700&q=80",
    alt: "A musician performing with a guitar",
  },
];

function NycClock() {
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "America/New_York" }).format(now));
      const hour = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "America/New_York" }).format(now));
      setStatus(statusFor(hour));
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      NYC {time}
      {status && <span className="hidden sm:inline">, {status}</span>}
    </span>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-image relative mx-auto w-full max-w-md lg:mr-0" aria-hidden="true">
      <div className="hero-blob absolute inset-[7%] rounded-[42%] bg-primary/25" />
      <div className="absolute -left-1 top-[14%] rounded-full border border-border bg-card px-4 py-2 text-xs font-medium shadow-elegant">UI + product + code</div>
      <div className="absolute -right-2 bottom-[13%] z-20 rotate-6 rounded-2xl bg-foreground px-5 py-4 text-background shadow-elegant">
        <p className="font-display text-2xl font-semibold">100+</p>
        <p className="mt-0.5 text-xs text-background/65">customers reached</p>
      </div>
      <div className="hero-ui relative z-10 mx-auto w-[88%] rotate-3 rounded-[1.75rem] border border-foreground/10 bg-card p-4 shadow-elegant">
        <div className="flex items-center justify-between border-b border-border px-1 pb-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
          <span className="rounded-full bg-muted px-3 py-1 text-[10px] text-muted-foreground">A more human interface</span>
        </div>
        <div className="mt-5 rounded-2xl bg-muted p-4">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-foreground text-[10px] text-background">AI</span>
            ShredAI
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
          </div>
          <p className="mt-5 max-w-[15rem] font-display text-xl font-medium leading-snug">How can I help you move forward?</p>
          <div className="mt-5 space-y-2">
            <div className="h-2 w-full rounded-full bg-border" />
            <div className="h-2 w-4/5 rounded-full bg-border" />
            <div className="h-2 w-3/5 rounded-full bg-border" />
          </div>
        </div>
        <div className="ml-auto mt-4 max-w-[75%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-xs leading-relaxed text-primary-foreground">
          Clear, useful, and easy to use.
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-full border border-border px-4 py-3 text-xs text-muted-foreground">
          <span>Start a conversation...</span>
          <span className="ml-auto grid h-7 w-7 place-items-center rounded-full bg-foreground text-background">↑</span>
        </div>
      </div>
      <svg className="absolute -bottom-2 left-[4%] h-16 w-16 text-primary" viewBox="0 0 64 64" fill="none">
        <path d="M32 3v58M3 32h58M11 11l42 42M53 11 11 53" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function ProjectArtwork({ title }: { title: string }) {
  if (title === "ShredAI") {
    return (
      <div className="project-art relative mx-auto w-full max-w-md py-6" aria-hidden="true">
        <div className="rotate-[-2deg] rounded-2xl border border-foreground/10 bg-card p-4 shadow-elegant">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-2 w-2 rounded-full bg-secondary" />
            <span className="ml-auto text-[10px] text-muted-foreground">Streaming conversation</span>
          </div>
          <div className="mt-4 grid grid-cols-[3.25rem_1fr] gap-3">
            <div className="rounded-xl bg-foreground p-2">
              <div className="h-2 w-6 rounded-full bg-background/70" />
              <div className="mt-4 h-1.5 w-full rounded-full bg-background/25" />
              <div className="mt-2 h-1.5 w-full rounded-full bg-background/25" />
              <div className="mt-2 h-1.5 w-2/3 rounded-full bg-background/25" />
            </div>
            <div>
              <div className="rounded-xl rounded-tl-sm bg-muted p-3">
                <div className="h-2 w-4/5 rounded-full bg-border" />
                <div className="mt-2 h-2 w-full rounded-full bg-border" />
                <div className="mt-2 h-2 w-3/5 rounded-full bg-border" />
              </div>
              <div className="ml-auto mt-3 w-3/4 rounded-xl rounded-br-sm bg-primary p-3">
                <div className="h-2 w-full rounded-full bg-primary-foreground/50" />
                <div className="mt-2 h-2 w-2/3 rounded-full bg-primary-foreground/50" />
              </div>
              <div className="mt-4 flex items-center rounded-full border border-border px-3 py-2">
                <span className="h-1.5 w-2/3 rounded-full bg-border" />
                <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-foreground text-[9px] text-background">↑</span>
              </div>
            </div>
          </div>
        </div>
        <span className="absolute -right-2 top-0 rotate-6 rounded-full bg-foreground px-3 py-2 text-[10px] text-background shadow-elegant">Built for real work</span>
      </div>
    );
  }

  const isHeartshare = title === "Heartshare Designs";
  return (
    <div className="project-art relative mx-auto w-full max-w-sm py-5" aria-hidden="true">
      <div className="rotate-2 rounded-2xl border border-foreground/10 bg-card p-4 shadow-elegant">
        <div className="flex items-center justify-between border-b border-border pb-3 text-[10px] font-medium">
          <span>{title}</span>
          <span className="rounded-full border border-border px-2.5 py-1">Shop online</span>
        </div>
        <div className={`mt-4 rounded-xl p-4 ${isHeartshare ? "bg-blush" : "bg-secondary"}`}>
          <p className="font-serif text-2xl italic">Made with care.</p>
          <div className="mt-1 h-1.5 w-2/5 rounded-full bg-foreground/20" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["bg-secondary", "bg-accent", "bg-blush"].map((color, index) => (
            <div key={color}>
              <div className={`grid aspect-square place-items-center rounded-lg ${color}`}>
                <div className={`h-8 w-8 ${index === 1 ? "rounded-full" : "rotate-45 rounded-sm"} border border-foreground/20 bg-card/60`} />
              </div>
              <div className="mx-auto mt-2 h-1.5 w-2/3 rounded-full bg-border" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-1 -left-2 -rotate-6 rounded-xl border border-border bg-card px-4 py-3 text-[10px] shadow-elegant">Manual orders → online sales</div>
    </div>
  );
}

function Index() {
  const [openJob, setOpenJob] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("sejlaali@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="mx-auto max-w-[80rem] px-5 text-foreground sm:px-8 lg:px-12">
      <nav className="flex items-center justify-between gap-4 py-6 text-sm" aria-label="Main navigation">
        <a href="#top" className="flex shrink-0 items-center gap-2 font-display text-base font-semibold tracking-[-0.03em]">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden />
          sejla ali
        </a>
        <div className="hidden items-center gap-1 rounded-full border border-border bg-card/75 p-1.5 shadow-sm backdrop-blur-md md:flex">
          <a href="#work" className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background">Work</a>
          <a href="#experience" className="rounded-full px-4 py-2 text-xs font-medium transition-colors hover:bg-muted">Experience</a>
          <a href="#interests" className="rounded-full px-4 py-2 text-xs font-medium transition-colors hover:bg-muted">Beyond work</a>
        </div>
        <a href="#contact" className="group flex shrink-0 items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-xs font-medium text-background transition-transform hover:-translate-y-0.5 sm:px-5">
          Let's talk <span aria-hidden className="transition-transform group-hover:rotate-45">↗</span>
        </a>
      </nav>

      <header id="top" className="grid items-center gap-16 pb-24 pt-16 md:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pb-32 lg:pt-28">
        <div>
          <p className="hero-line font-serif text-2xl italic md:text-3xl">Hi, I'm Sejla <span className="whitespace-nowrap text-muted-foreground">(SHAY-lah).</span></p>
          <p className="hero-line mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">UI &amp; Product Engineer · New York · Open to remote</p>
          <h1 className="hero-line mt-7 max-w-3xl font-display text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.055em] sm:text-6xl lg:text-[4.35rem]">
            I build AI products with a <em className="font-serif font-normal italic tracking-[-0.02em] text-primary">human</em> point of view.
          </h1>
          <p className="hero-line mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Seven years at OpenAsset, from Support Engineer to Software Engineer II. I helped launch ShredAI to 100+ customers. My focus is the interface: how people move through a product, where they get stuck, and how feedback shapes what comes next.
          </p>
          <div className="hero-line mt-9 flex flex-wrap items-center gap-4">
            <a href="#work" className="group rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5">
              Explore my work <span aria-hidden className="ml-2 inline-block transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              <NycClock />
            </span>
          </div>
        </div>
        <HeroArtwork />
      </header>

      <section id="work" className="scroll-reveal scroll-mt-8 py-16 md:py-24" aria-labelledby="work-heading">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Selected work</p>
            <h2 id="work-heading" className="max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-5xl">
              A few things I've helped <em className="font-serif font-normal italic text-primary">shape.</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Products, storefronts, and the interfaces that make them useful.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={`project-card group overflow-hidden rounded-[2rem] border border-foreground/5 ${project.theme} ${index === 0 ? "lg:col-span-2 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center" : ""}`}
            >
              <div className={`flex min-h-72 items-center justify-center overflow-hidden px-7 sm:px-12 ${index === 0 ? "lg:order-2 lg:min-h-[26rem]" : "sm:min-h-80"}`}>
                <ProjectArtwork title={project.title} />
              </div>
              <div className="p-7 sm:p-9 lg:p-10">
                <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  <span className="text-primary">0{index + 1}</span>
                  <span>{project.type}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-5">
                  <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{project.title}</h3>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-foreground/15 text-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-foreground group-hover:text-background" aria-hidden>↗</span>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{project.description}</p>
                <span className="link-underline mt-7 inline-block text-sm font-medium">Visit the project</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="scroll-reveal my-16 rounded-[2rem] bg-foreground px-6 py-12 text-background sm:px-10 md:my-24 md:px-14 md:py-16" aria-labelledby="approach-heading">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-background/55">How I think about UI</p>
            <h2 id="approach-heading" className="mt-5 max-w-md font-serif text-4xl italic leading-[1.08] md:text-5xl">Start with the person, not the component.</h2>
          </div>
          <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {principles.map((principle) => (
              <div key={principle.number} className="border-t border-background/20 pt-5">
                <span className="text-xs text-primary-soft">{principle.number}</span>
                <h3 className="mt-3 text-sm font-medium">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-background/60">{principle.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-reveal scroll-mt-8 py-16 md:py-24" aria-labelledby="experience-heading">
        <div className="grid gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Experience</p>
            <h2 id="experience-heading" className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-5xl">Seven years of <em className="font-serif font-normal italic text-primary">getting curious.</em></h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">From solving support problems to designing and building the software behind them.</p>
          </div>
          <div>
            <ol className="border-t border-foreground/15">
              {jobs.map((job, index) => {
                const open = openJob === index;
                return (
                  <li key={job.role} className="border-b border-foreground/15">
                    <button
                      type="button"
                      onClick={() => setOpenJob(open ? null : index)}
                      aria-expanded={open}
                      className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 text-left sm:grid-cols-[7.5rem_minmax(0,1fr)_auto]"
                    >
                      <span className="hidden text-xs tabular-nums text-muted-foreground sm:block">{job.years}</span>
                      <span className="min-w-0">
                        <span className="block font-display text-lg font-medium tracking-[-0.025em] transition-colors group-hover:text-primary">{job.role}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{job.place}</span>
                      </span>
                      <span aria-hidden className={`grid h-8 w-8 place-items-center rounded-full border border-border text-lg transition-all duration-300 ${open ? "rotate-45 bg-foreground text-background" : "group-hover:bg-muted"}`}>+</span>
                    </button>
                    <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <p className="max-w-xl pb-7 text-sm leading-relaxed text-muted-foreground sm:pl-[8.5rem]">
                          <span className="mb-2 block text-xs sm:hidden">{job.years}</span>
                          {job.note}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-border bg-card/60 px-3.5 py-2 text-xs text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="interests" className="scroll-reveal scroll-mt-8 py-16 md:py-24" aria-labelledby="interests-heading">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Beyond the screen</p>
            <h2 id="interests-heading" className="mt-5 font-display text-4xl font-semibold tracking-[-0.045em] md:text-5xl">A little more <em className="font-serif font-normal italic text-primary">me.</em></h2>
          </div>
          <p className="text-sm text-muted-foreground">Usually exploring, training, or listening.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {interests.map((interest, index) => (
            <article key={interest.title} className={`interest-card group rounded-[1.75rem] border border-border bg-card/70 p-3 ${index === 1 ? "md:translate-y-8" : ""}`}>
              <div className="overflow-hidden rounded-[1.25rem]">
                <img
                  src={interest.image}
                  alt={interest.alt}
                  width={700}
                  height={525}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="px-3 pb-4 pt-6">
                <h3 className="font-serif text-3xl italic">{interest.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{interest.text}</p>
                {interest.places && (
                  <ul aria-label="Places I've been" className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground">
                    {interest.places.map((place, placeIndex) => (
                      <li key={place}>
                        {place}{placeIndex < (interest.places?.length ?? 0) - 1 ? " ·" : ""}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-reveal scroll-mt-8 pb-10 pt-24 md:pt-36">
        <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-6 py-16 text-background sm:px-10 md:px-14 md:py-20">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[40px] border-primary/25" aria-hidden />
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-background/55">Say hi</p>
          <h2 className="relative mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.05em] md:text-6xl">
            Have a good problem? <em className="font-serif font-normal italic text-primary-soft">Let's talk.</em>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-background/60 md:text-base">I'm always happy to talk through a product, a tricky workflow, or a new opportunity.</p>
          <div className="relative mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="group relative overflow-hidden rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-transform active:scale-95"
            >
              <span className={`block transition-transform duration-300 ${copied ? "-translate-y-8" : ""}`}>sejlaali@gmail.com</span>
              <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${copied ? "" : "translate-y-8"}`}>Copied ✓</span>
            </button>
            <a href="mailto:sejlaali@gmail.com" className="rounded-full border border-background/30 px-6 py-3.5 text-sm transition-colors hover:border-primary-soft hover:text-primary-soft">Send email</a>
            <a href={resumeAsset.url} download="Sejla_Ali_Resume.pdf" className="rounded-full border border-background/30 px-6 py-3.5 text-sm transition-colors hover:border-primary-soft hover:text-primary-soft">Resume (PDF) ↓</a>
            <a href="https://linkedin.com/in/sejlaali" target="_blank" rel="noreferrer" className="rounded-full border border-background/30 px-6 py-3.5 text-sm transition-colors hover:border-primary-soft hover:text-primary-soft">LinkedIn ↗</a>
          </div>
        </div>
        <footer className="mt-14 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Sejla Ali · Made in New York, between sets</p>
          <a href="#top" className="link-underline self-start">Back to top ↑</a>
        </footer>
      </section>
    </main>
  );
}
