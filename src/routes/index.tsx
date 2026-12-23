import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { StudioIllustration } from "@/components/home/StudioIllustration";
import { caseStudies } from "@/content/case-studies";
import { shareTags } from "@/lib/share";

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
        content: "Selected work, case studies and experience, from AI chat interfaces to online stores for small businesses.",
      },
      { property: "og:type", content: "website" },
      ...shareTags("/"),
    ],
  }),
  component: Index,
});

const jobs = [
  {
    years: "2024 to now",
    role: "Software Engineer II",
    place: "OpenAsset, NYC",
    note: "Built the real-time streaming chat UI for ShredAI (100+ customers). Co-own engineering for the upcoming Egnyte and SharePoint integrations, not yet released. Created Claude Code workflows, with custom skills and subagents, that 3 engineers adopted, cutting manual review time by 50%. Planned and shipped bulk proposal editing, using Claude subagents to generate tickets and work them in parallel. Mentored 2 junior engineers.",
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
    note: "Led a design-system refactor in Storybook, built D3 system-metrics dashboards, and shipped a Next.js and GraphQL app. Also delivered localization and user management features across the platform.",
  },
  {
    years: "2019 to 2020",
    role: "Support Engineer",
    place: "OpenAsset",
    note: "Wrote internal scripts that saved the support team 5 hours a week, which got me promoted into engineering within a year.",
  },
  {
    years: "2017 & 2019",
    role: "B.A. Political Science, Software Engineering Immersive",
    place: "Hunter College (CUNY), General Assembly",
    note: "From politics to programming.",
  },
];

const independentProjects = [
  {
    title: "Ash & Co.",
    type: "Website and online store",
    description: "A first website and online store for a handmade jewelry enterprise that provides job training for people with disabilities. Before this, every order was taken by hand.",
    href: "https://shopashandco.org/",
    image: "/work/ash-and-co.jpg",
    alt: "Homepage of the Ash & Co. store, with a close-up of beaded bracelets",
  },
  {
    title: "Heartshare Designs",
    type: "Shopify store",
    description: "From in-person sales and hand-tracked orders to a full online store for a student-run vocational program.",
    href: "https://heartsharedesigns.com",
    image: "/work/heartshare-designs.jpg",
    alt: "Product listing page of the Heartshare Designs store",
  },
];

const skills = ["TypeScript", "React", "Next.js", "Node.js", "GraphQL", "SQL", "LLM interfaces", "Streaming UI", "Claude Code", "Shopify", "Docker", "Mixpanel"];

const principles = [
  { title: "Understand the friction", text: "Start with what the person is trying to do and where the current experience gets in their way." },
  { title: "Talk through the workflow", text: "Map the steps, discuss the trade-offs, and make the why clear before choosing the interface." },
  { title: "Build the interaction", text: "Turn product intent into a working UI, including the in-between states that make it feel considered." },
  { title: "Look at the result", text: "Use what happens after release to learn what helped and decide what needs another iteration." },
];

const interests = [
  {
    title: "Traveling",
    text: "South Korea and Iceland are my latest favorites. I love experiencing new norms, and seeing more of the world fuels my soul.",
    image: "/interests/travel.jpg",
    alt: "Sejla standing in front of a waterfall in Iceland",
  },
  {
    title: "Fitness",
    text: "A little of everything to stay healthy: strength training for sure, a run here and there, and Pilates or HIIT classes for the fun of it.",
    image: "/interests/fitness.jpg",
    alt: "A Pilates studio with reformers and arched, backlit mirrors",
  },
  {
    title: "Music",
    text: "I need music for close to everything. It sets the vibe, it's what makes a movie scene hit, and sometimes it's an EDM show under the K Bridge.",
    image: "/interests/music.webp",
    position: "50% 100%",
    alt: "Green stage lights and haze over the crowd at an EDM show under the K Bridge",
  },
];

function statusFor(hour: number) {
  if (hour >= 6 && hour < 9) return "probably at the gym";
  if (hour >= 9 && hour < 18) return "probably shipping something";
  if (hour >= 18 && hour < 23) return "music on, off duty";
  return "probably asleep";
}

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

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
      {children}
    </h2>
  );
}

function Index() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("sejlaali@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main id="top" className="mx-auto max-w-[76rem] px-5 sm:px-8">
      <nav className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6" aria-label="Main navigation">
        <a href="#top" className="font-semibold">Sejla Ali</a>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
          <a href="#work" className="hover:text-primary">Work</a>
          <a href="#experience" className="hover:text-primary">Experience</a>
          <a href="#interests" className="hover:text-primary">Interests</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </div>
      </nav>

      <header className="grid gap-10 pb-16 pt-10 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,1fr)_27rem] xl:gap-16">
        <div>
          <h1 className="max-w-4xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl xl:text-7xl">
            I build interfaces for complex B2B products.
          </h1>
          <p className="mt-8 max-w-[38rem] text-lg leading-relaxed text-muted-foreground md:mt-10">
            I'm Sejla, a product-minded frontend engineer in New York. At OpenAsset, I built the streaming chat interface for ShredAI, an AI proposal-writing tool used by 100+ customers. I started there in support seven years ago, and now build mainly with Claude Code, in React, TypeScript and GraphQL.
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Pronounced SHAY-lah
            <br />
            Open to remote
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-medium">
            <a href="/Sejla_Ali_Resume.pdf" download="Sejla_Ali_Resume.pdf" className="text-link">Resume (PDF)</a>
            <a href="https://github.com/sejlaali" target="_blank" rel="noreferrer" className="text-link">GitHub</a>
            <a href="https://linkedin.com/in/sejlaali" target="_blank" rel="noreferrer" className="text-link">LinkedIn</a>
          </div>
        </div>
        <div className="md:max-w-[44rem]">
          <StudioIllustration />
        </div>
      </header>

      <section id="work" className="scroll-mt-6" aria-labelledby="work-heading">
        <div className="mb-8">
          <SectionHeading id="work-heading">Selected work</SectionHeading>
        </div>

        <div className="space-y-14 md:space-y-16">
          {caseStudies.map((study) => (
            <Link key={study.slug} to={study.path} className="group grid gap-6 md:grid-cols-[1.35fr_1fr] md:gap-10 lg:gap-14">
              <div className={`flex min-h-72 justify-center overflow-hidden rounded-md px-6 pt-12 sm:min-h-[21rem] sm:px-10 ${study.theme}`}>
                <div className="preview-lift -mb-3 flex w-full justify-center">
                  <study.Preview />
                </div>
              </div>
              <div className="flex flex-col items-start md:py-2">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{study.name}</h3>
                <p className="mt-1 text-[15px] text-muted-foreground">{study.type}</p>
                <p className="mt-5 max-w-md leading-relaxed">{study.cardSummary}</p>
                <span className="text-link mt-6 font-medium">Read the case study</span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-20 md:mt-24" aria-labelledby="independent-heading">
          <div className="mb-8 flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
            <SectionHeading id="independent-heading">Freelance</SectionHeading>
            <p className="text-[15px] text-muted-foreground">Storefronts for small businesses and nonprofits.</p>
          </div>
          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            {independentProjects.map((project) => (
              <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="group">
                <img
                  src={project.image}
                  alt={project.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="aspect-[8/5] w-full rounded-md border border-border object-cover object-top"
                />
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em]">{project.title}</h3>
                <p className="mt-1 text-[15px] text-muted-foreground">{project.type}</p>
                <p className="mt-3 max-w-md leading-relaxed">{project.description}</p>
                <span className="text-link mt-4 inline-block font-medium">
                  Visit the site<span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </section>

      <section className="mt-20 border-t border-foreground pt-8 md:mt-28" aria-labelledby="approach-heading">
        <SectionHeading id="approach-heading">How I work</SectionHeading>
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => (
            <div key={principle.title}>
              <h3 className="font-semibold">{principle.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{principle.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mt-20 scroll-mt-6 border-t border-foreground pt-8 md:mt-28" aria-labelledby="experience-heading">
        <SectionHeading id="experience-heading">Experience</SectionHeading>
        <ol className="mt-6 divide-y divide-border">
          {jobs.map((job) => (
            <li key={job.role} className="grid gap-x-8 gap-y-2 py-7 md:grid-cols-[8rem_1fr_1.6fr]">
              <p className="text-[15px] tabular-nums text-muted-foreground">{job.years}</p>
              <div>
                <h3 className="font-semibold">{job.role}</h3>
                <p className="text-[15px] text-muted-foreground">{job.place}</p>
              </div>
              <p className="max-w-[38rem] leading-relaxed">{job.note}</p>
            </li>
          ))}
          <li className="grid gap-x-8 gap-y-2 py-7 md:grid-cols-[8rem_1fr_1.6fr]">
            <h3 className="font-semibold md:col-start-2">Tools</h3>
            <p className="max-w-[38rem] leading-relaxed">{skills.join(", ")}</p>
          </li>
        </ol>
      </section>

      <section id="interests" className="mt-16 scroll-mt-6 border-t border-foreground pt-8 md:mt-20" aria-labelledby="interests-heading">
        <SectionHeading id="interests-heading">Outside of work</SectionHeading>
        <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
          {interests.map((interest) => (
            <article key={interest.title}>
              <img
                src={interest.image}
                alt={interest.alt}
                style={interest.position ? { objectPosition: interest.position } : undefined}
                width={900}
                height={1125}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-md object-cover"
              />
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em]">{interest.title}</h3>
              <p className="mt-2 leading-relaxed">{interest.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mt-20 scroll-mt-6 border-t border-foreground pt-8 md:mt-28" aria-labelledby="contact-heading">
        <SectionHeading id="contact-heading">Get in touch</SectionHeading>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">I'm always happy to talk through a product, a tricky workflow, or a new opportunity.</p>
        <a href="mailto:sejlaali@gmail.com" className="text-link mt-8 inline-block text-[1.65rem] font-semibold tracking-[-0.025em] sm:text-5xl">sejlaali@gmail.com</a>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-medium">
          <button type="button" onClick={copyEmail} aria-live="polite" className="text-link cursor-pointer">{copied ? "Copied" : "Copy email"}</button>
          <a href="/Sejla_Ali_Resume.pdf" download="Sejla_Ali_Resume.pdf" className="text-link">Resume (PDF)</a>
          <a href="https://linkedin.com/in/sejlaali" target="_blank" rel="noreferrer" className="text-link">LinkedIn</a>
          <a href="https://github.com/sejlaali" target="_blank" rel="noreferrer" className="text-link">GitHub</a>
        </div>
        <footer className="mt-20 flex flex-col justify-between gap-2 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Sejla Ali</p>
          <NycClock />
        </footer>
      </section>
    </main>
  );
}
