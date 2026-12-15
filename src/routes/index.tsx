import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent } from "react";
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
    type: "AI product",
    description: "Streaming chat UI for an AI assistant used by 100+ customers.",
    href: "https://openasset.com/platform/shred",
    why: "Bring an AI assistant into a real customer-facing product.",
    contribution: "Built the real-time streaming chat interface.",
    outcome: "Helped launch ShredAI to 100+ customers.",
    flow: ["Customer message", "Streaming AI response", "Ongoing conversation"],
  },
  {
    title: "Heartshare Designs",
    type: "Shopify",
    description:
      "Took a student-run vocational program from in-person sales and hand-tracked orders to a full online store.",
    href: "https://heartsharedesigns.com",
    why: "A student-run vocational program relied on in-person sales and hand-tracked orders.",
    contribution: "Built a Shopify store to move the program's sales online.",
    outcome: "A full online store in place of an in-person-only sales process.",
    flow: ["In-person sales", "Hand-tracked orders", "Online store"],
  },
  {
    title: "Ash & Co.",
    type: "E-commerce",
    description: "First website and online store for a business that was taking every order by hand.",
    href: "https://shopashandco.org/",
    why: "The business was taking every order by hand and had no online store.",
    contribution: "Built its first website and online store.",
    outcome: "An online sales channel for a previously manual business.",
    flow: ["Manual orders", "First website", "Online sales"],
  },
];

const skills = ["TypeScript", "React", "Next.js", "Node.js", "GraphQL", "SQL", "LLM interfaces", "Streaming UI", "Claude Code", "Shopify", "Docker", "Mixpanel"];

function statusFor(hour: number) {
  if (hour >= 6 && hour < 9) return "probably at the gym";
  if (hour >= 9 && hour < 18) return "probably shipping something";
  if (hour >= 18 && hour < 23) return "music on, off duty";
  return "probably asleep";
}

const interests: { title: string; text: string; image: string; places?: string[] }[] = [
  {
    title: "Traveling",
    text: "New cities, local food markets, and taking the long way around.",
    places: ["Thailand", "South Korea", "Croatia", "Guyana", "Czech Republic", "Portugal", "Iceland"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Fitness",
    text: "Strength training and the discipline that follows me back to work.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Music",
    text: "Always on. Sometimes the focus, sometimes the reset.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=700&q=80",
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
      {status && <span className="hidden md:inline">, {status}</span>}
    </span>
  );
}

function WaveName({ text }: { text: string }) {
  return (
    <span className="wave inline-block" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden style={{ transitionDelay: `${i * 30}ms` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

function useFollower() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (el) el.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 60}px)`;
  };
  return { ref, onMove };
}

function Index() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [openJob, setOpenJob] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const follower = useFollower();
  const activeInterest = hovered === null ? undefined : interests[hovered];

  const copyEmail = async () => {
    await navigator.clipboard.writeText("sejlaali@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="mx-auto max-w-5xl px-6 text-foreground md:px-10">
      <nav className="flex items-center justify-between py-8 text-sm">
        <a href="#top" className="font-medium">Sejla Ali</a>
        <div className="flex items-center gap-6 text-muted-foreground">
          <a href="#work" className="link-underline hidden sm:inline">Work</a>
          <a href="#experience" className="link-underline hidden sm:inline">Experience</a>
          <a href="#interests" className="link-underline hidden sm:inline">Interests</a>
          <span className="flex items-center gap-2 text-xs">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            <NycClock />
          </span>
        </div>
      </nav>

      <header id="top" className="pb-28 pt-24 md:pb-40 md:pt-36">
        <p className="hero-line text-sm text-muted-foreground">UI &amp; Product Engineer · New York · Open to remote</p>
        <h1 className="hero-line mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-6xl">
          Hi, I'm <WaveName text="Sejla" />
          {" "}<span className="font-serif font-normal italic text-muted-foreground">(SHAY-lah)</span>
          <span className="text-primary">.</span> I build AI products with a{" "}
          <span className="relative inline-block">
            <em className="font-serif font-normal italic">human</em>
            <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="squiggle absolute -bottom-1 left-0 h-3 w-full text-primary">
              <path d="M2 8 C 30 2, 50 11, 80 6 S 130 2, 160 7 S 190 9, 198 4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" pathLength={1} />
            </svg>
          </span>{" "}
          point of view.
        </h1>
        <p className="hero-line mt-8 max-w-lg leading-relaxed text-muted-foreground">
          Seven years at OpenAsset, from Support Engineer to Software Engineer II. I helped launch ShredAI to 100+ customers.
          My focus is the interface: how people move through a product, where they get stuck, and how feedback shapes what comes next.
        </p>
      </header>

      <section id="work" className="scroll-reveal py-16">
        <h2 className="mb-3 text-sm text-muted-foreground">Selected work</h2>
        <p className="mb-8 max-w-xl font-serif text-3xl italic md:text-4xl">The interface is only half the story.</p>
        <ul className="border-t border-border">
          {projects.map((p, i) => (
            <li key={p.title} className="border-b border-border py-9 md:py-12">
              <div className="mb-5 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="tabular-nums text-primary">0{i + 1}</span>
                <span>{p.type}</span>
              </div>
              <a href={p.href} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-6 outline-hidden">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">{p.title}</h3>
                <span aria-hidden className="text-xl text-muted-foreground transition-transform duration-300 group-hover:rotate-45 group-hover:text-primary">↗</span>
              </a>
              <p className="mt-3 max-w-xl text-muted-foreground">{p.description}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs" aria-label={`${p.title} workflow`}>
                {p.flow.map((step, n) => (
                  <span key={step} className="flex items-center gap-3">
                    <span className="rounded-full border border-border px-3 py-1.5">{step}</span>
                    {n < p.flow.length - 1 && <span aria-hidden className="text-primary">→</span>}
                  </span>
                ))}
              </div>
              <dl className="mt-8 grid gap-6 text-sm sm:grid-cols-3">
                {[{ label: "Why it mattered", text: p.why }, { label: "My contribution", text: p.contribution }, { label: "End result", text: p.outcome }].map((item) => (
                  <div key={item.label}>
                    <dt className="mb-2 font-medium">{item.label}</dt>
                    <dd className="leading-relaxed text-muted-foreground">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="scroll-reveal py-16" aria-labelledby="approach-heading">
        <h2 id="approach-heading" className="text-sm text-muted-foreground">How I think about UI</h2>
        <p className="mt-4 max-w-2xl font-serif text-3xl italic md:text-4xl">Start with the person, not the component.</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[
            { title: "01 · Understand the friction", text: "What is the person trying to do? Where does the current experience get in their way? Feedback gives the problem a human context." },
            { title: "02 · Talk through the workflow", text: "Map the steps, discuss the trade-offs, and make the why clear before deciding what the interface should be." },
            { title: "03 · Build the interaction", text: "Turn the product intent into a working UI. The in-between states matter as much as the finished screen." },
            { title: "04 · Look at the result", text: "Does it help someone finish the task? Use what happens after release to decide what needs another iteration." },
          ].map((step) => (
            <div key={step.title} className="border-t border-border pt-5">
              <h3 className="text-sm font-medium">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="scroll-reveal py-16">
        <h2 className="mb-6 text-sm text-muted-foreground">Experience</h2>
        <ol className="border-t border-border">
          {jobs.map((job, i) => {
            const open = openJob === i;
            return (
              <li key={job.role} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpenJob(open ? null : i)}
                  aria-expanded={open}
                  className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-5 text-left sm:grid-cols-[8rem_minmax(0,1fr)_auto]"
                >
                  <span className="hidden text-sm tabular-nums text-muted-foreground sm:block">{job.years}</span>
                  <span className="min-w-0">
                    <span className="font-medium transition-colors group-hover:text-primary">{job.role}</span>
                    <span className="text-muted-foreground">, {job.place}</span>
                  </span>
                  <span aria-hidden className={`text-lg text-muted-foreground transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="overflow-hidden pb-0 text-muted-foreground sm:pl-[9rem]">
                    <span className="block max-w-xl pb-6 leading-relaxed">
                      <span className="sm:hidden">{job.years} · </span>
                      {job.note}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-10 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section id="interests" className="scroll-reveal py-16" onMouseMove={follower.onMove}>
        <h2 className="mb-6 text-sm text-muted-foreground">Off duty</h2>
        <ul className="border-t border-border">
          {interests.map((it, i) => (
            <li
              key={it.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group grid gap-2 border-b border-border py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline"
            >
              <h3 className={`font-serif text-4xl italic transition-all duration-300 md:text-5xl ${hovered !== null && hovered !== i ? "opacity-30" : ""} group-hover:text-primary`}>
                {it.title}
              </h3>
              <div className="min-w-0">
                <p className="text-muted-foreground">{it.text}</p>
                {it.places && (
                  <ul aria-label="Places I've been" className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                    {it.places.map((place, n) => (
                      <li key={place} className="flex items-center gap-3">
                        {place}
                        {n < (it.places?.length ?? 0) - 1 && <span aria-hidden className="text-primary">·</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div
          ref={follower.ref}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
        >
          {interests.map((it, i) => (
            <img
              key={it.title}
              src={it.image}
              alt=""
              loading="lazy"
              className={`absolute left-0 top-0 aspect-[4/5] w-52 rounded-sm object-cover shadow-lg transition-all duration-300 ${activeInterest && hovered === i ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
            />
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-reveal pb-12 pt-24">
        <div className="rounded-3xl bg-foreground px-6 py-14 text-background md:px-14 md:py-20">
        <p className="text-sm text-background/60">Say hi</p>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
          Have a good problem? <em className="font-serif font-normal italic text-primary-soft">Let's talk.</em>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="group relative overflow-hidden rounded-full bg-background px-6 py-3 text-sm text-foreground transition-transform active:scale-95"
          >
            <span className={`block transition-transform duration-300 ${copied ? "-translate-y-8" : ""}`}>sejlaali@gmail.com</span>
            <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${copied ? "" : "translate-y-8"}`}>Copied ✓</span>
          </button>
          <a href="mailto:sejlaali@gmail.com" className="rounded-full border border-background/30 px-6 py-3 text-sm transition-colors hover:border-primary-soft hover:text-primary-soft">
            Send email
          </a>
          <a href={resumeAsset.url} download="Sejla_Ali_Resume.pdf" className="rounded-full border border-background/30 px-6 py-3 text-sm transition-colors hover:border-primary-soft hover:text-primary-soft">
            Resume (PDF) ↓
          </a>
          <a href="https://linkedin.com/in/sejlaali" target="_blank" rel="noreferrer" className="rounded-full border border-background/30 px-6 py-3 text-sm transition-colors hover:border-primary-soft hover:text-primary-soft">
            LinkedIn ↗
          </a>
        </div>
        </div>
        <footer className="mt-16 flex justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Sejla Ali · Made in New York, between sets</p>
          <a href="#top" className="link-underline">Back to top ↑</a>
        </footer>
      </section>
    </main>
  );
}
