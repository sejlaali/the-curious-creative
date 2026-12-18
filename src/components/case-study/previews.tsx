/**
 * Original, decorative previews of each case-study prototype. They use fictional
 * names and abstract UI so nothing resembles an employer's product screens.
 */

export function ShredAIPreview({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <div className={`project-art relative mx-auto w-full py-6 ${size === "lg" ? "max-w-lg" : "max-w-md"}`} aria-hidden="true">
      <div className="rotate-[-2deg] rounded-2xl border border-foreground/10 bg-card p-4 shadow-elegant">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="h-2 w-2 rounded-full bg-secondary" />
          <span className="ml-auto text-[10px] text-muted-foreground">Streaming conversation</span>
        </div>
        <div className="mt-4 grid grid-cols-[3.5rem_1fr] gap-3">
          <div className="space-y-1.5 rounded-xl bg-foreground p-2">
            <div className="h-2 w-6 rounded-full bg-background/70" />
            <div className="!mt-3 rounded-md bg-background/20 p-1">
              <div className="h-1.5 w-full rounded-full bg-background/60" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-background/25" />
            <div className="h-1.5 w-2/3 rounded-full bg-background/25" />
          </div>
          <div>
            <div className="ml-auto w-3/4 rounded-xl rounded-br-sm bg-primary p-3">
              <div className="h-2 w-full rounded-full bg-primary-foreground/50" />
              <div className="mt-2 h-2 w-2/3 rounded-full bg-primary-foreground/50" />
            </div>
            <div className="mt-3 rounded-xl rounded-tl-sm bg-muted p-3">
              <div className="h-2 w-4/5 rounded-full bg-border" />
              <div className="mt-2 h-2 w-full rounded-full bg-border" />
              <div className="mt-2 flex items-center gap-1.5">
                <div className="h-2 w-2/5 rounded-full bg-border" />
                <span className="stream-caret h-3 w-[3px] rounded-full bg-primary" />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full border border-border px-2 py-1 text-[9px] text-muted-foreground">Tighten tone</span>
              <span className="rounded-full border border-border px-2 py-1 text-[9px] text-muted-foreground">Add a summary</span>
            </div>
            <div className="mt-3 flex items-center rounded-full border border-border px-3 py-2">
              <span className="h-1.5 w-2/3 rounded-full bg-border" />
              <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-foreground text-[9px] text-background">↑</span>
            </div>
          </div>
        </div>
      </div>
      <span className="absolute -right-2 top-0 rotate-6 rounded-full bg-foreground px-3 py-2 text-[10px] text-background shadow-elegant">Responses, in real time</span>
    </div>
  );
}

export function IntegrationPreview() {
  const steps = [
    { label: "Connect", state: "done" },
    { label: "Choose folders", state: "done" },
    { label: "Review & sync", state: "current" },
  ] as const;

  return (
    <div className="project-art relative mx-auto w-full max-w-sm py-6" aria-hidden="true">
      <div className="rotate-2 rounded-2xl border border-foreground/10 bg-card p-4 shadow-elegant">
        <div className="flex items-center justify-between border-b border-border pb-3 text-[10px] font-medium">
          <span>Integrations</span>
          <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">Step 3 of 3</span>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary font-display text-xs font-semibold">Fb</span>
          <span className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span className="h-1 w-1 rounded-full bg-primary/70" />
            <span className="h-1 w-1 rounded-full bg-primary/40" />
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent font-display text-xs font-semibold">Cn</span>
        </div>
        <ol className="mt-4 space-y-2">
          {steps.map((step, index) => (
            <li key={step.label} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[10px] ${step.state === "current" ? "bg-muted font-medium" : "text-muted-foreground"}`}>
              <span className={`grid h-4 w-4 place-items-center rounded-full text-[8px] ${step.state === "done" ? "bg-foreground text-background" : "border border-primary text-primary"}`}>
                {step.state === "done" ? "✓" : index + 1}
              </span>
              {step.label}
            </li>
          ))}
        </ol>
      </div>
      <div className="absolute -bottom-1 -left-3 -rotate-6 flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 text-[10px] shadow-elegant">
        <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.65_0.14_155)]" />
        Connected · 128 files
      </div>
    </div>
  );
}

export function BulkEditPreview() {
  const rows = [true, true, false, true, false];

  return (
    <div className="project-art relative mx-auto w-full max-w-sm py-6" aria-hidden="true">
      <div className="-rotate-2 rounded-2xl border border-foreground/10 bg-card p-4 shadow-elegant">
        <div className="flex items-center justify-between border-b border-border pb-3 text-[10px] font-medium">
          <span>Proposal sections</span>
          <span className="text-muted-foreground">24 items</span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {rows.map((selected, index) => (
            <li key={index} className={`flex items-center gap-2.5 rounded-lg px-2 py-2 ${selected ? "bg-primary/10" : ""}`}>
              <span className={`grid h-3.5 w-3.5 place-items-center rounded-[4px] text-[8px] ${selected ? "bg-primary text-primary-foreground" : "border border-input"}`}>{selected ? "✓" : ""}</span>
              <span className="h-1.5 rounded-full bg-border" style={{ width: `${[58, 44, 66, 50, 38][index]}%` }} />
              <span className="ml-auto h-3 w-9 rounded-full bg-muted" />
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 rotate-1 items-center gap-3 whitespace-nowrap rounded-full bg-foreground py-2 pl-4 pr-2 text-[10px] text-background shadow-elegant">
        3 selected
        <span className="rounded-full bg-background px-3 py-1 text-foreground">Edit together</span>
      </div>
    </div>
  );
}

export function StorefrontPreview({ title, tone }: { title: string; tone: "blush" | "secondary" }) {
  return (
    <div className="project-art relative mx-auto w-full max-w-[15rem] py-4" aria-hidden="true">
      <div className="rotate-2 rounded-2xl border border-foreground/10 bg-card p-3 shadow-elegant">
        <div className="flex items-center justify-between border-b border-border pb-2 text-[9px] font-medium">
          <span>{title}</span>
          <span className="rounded-full border border-border px-2 py-0.5">Shop</span>
        </div>
        <div className={`mt-3 rounded-lg p-3 ${tone === "blush" ? "bg-blush" : "bg-secondary"}`}>
          <p className="font-serif text-lg italic leading-none">Made with care.</p>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {["bg-secondary", "bg-accent", "bg-blush"].map((color) => (
            <div key={color} className={`aspect-square rounded-md ${color}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
