import {
  cursorAt,
  DemoStage,
  Spinner,
  useDemoClock,
  useTargets,
  type CursorStep,
} from "./DemoLoop";

/**
 * Looping demo of bulk editing: select a third row, edit together, review, apply.
 * Fictional proposals and people.
 */

const DURATION = 11000;

const T = { select: 1200, edit: 2700, apply: 5000, applied: 5900 };

const STEPS: CursorStep[] = [
  { at: 300, target: "row-4", clickAt: T.select - 100 },
  { at: 1700, target: "edit", clickAt: T.edit - 100 },
  { at: 4000, target: "apply", clickAt: T.apply - 100 },
];

type Status = "Draft" | "In review" | "Approved" | "Submitted";

const ROWS: { id: number; title: string; proposal: string; owner: string; status: Status }[] = [
  {
    id: 1,
    title: "Executive summary",
    proposal: "Riverside Library",
    owner: "Maya Okafor",
    status: "Draft",
  },
  {
    id: 2,
    title: "Project approach",
    proposal: "Riverside Library",
    owner: "Leon Park",
    status: "Approved",
  },
  {
    id: 3,
    title: "Team & key personnel",
    proposal: "Riverside Library",
    owner: "Priya Shah",
    status: "Draft",
  },
  {
    id: 4,
    title: "Relevant experience",
    proposal: "Riverside Library",
    owner: "Priya Shah",
    status: "Draft",
  },
  {
    id: 5,
    title: "Fee schedule",
    proposal: "Harbor Point Terminal",
    owner: "Leon Park",
    status: "Submitted",
  },
];

const statusTone: Record<Status, string> = {
  Draft: "bg-muted text-muted-foreground",
  "In review": "bg-secondary text-secondary-foreground",
  Approved: "bg-[oklch(0.9_0.07_155)] text-[oklch(0.35_0.08_155)]",
  Submitted: "bg-accent text-accent-foreground",
};

export function BulkEditDemo() {
  const clock = useDemoClock(DURATION, 4300);
  const { t } = clock;
  const { target, elements } = useTargets();

  const applied = t >= T.applied;
  const selected = applied ? [] : t >= T.select ? [1, 3, 4] : [1, 3];
  const reviewing = t >= T.edit && !applied;
  const applying = t >= T.apply && !applied;

  return (
    <DemoStage
      clock={clock}
      elements={elements}
      cursor={cursorAt(t, STEPS)}
      className="h-[26rem] bg-background/60 text-left"
      label="Looping demo: a third proposal section is selected, the three are edited together, a review step shows Draft changing to In review, and the change is applied with a confirmation."
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold tracking-[-0.02em]">
              Proposal sections
            </p>
            <p className="text-[11px] text-muted-foreground">5 sections across 2 proposals</p>
          </div>
          <span className="rounded-full border border-input bg-card px-3 py-1.5 text-xs">
            All proposals ▾
          </span>
        </div>

        {/* Contextual bar: selection → review → result */}
        {!reviewing && !applied && (
          <div className="flex items-center gap-3 bg-foreground px-4 py-2.5 text-background sm:px-5">
            <span className="text-sm font-medium">{selected.length} selected</span>
            <span className="text-xs text-background/60">Clear</span>
            <span
              ref={target("edit")}
              className={`ml-auto rounded-full bg-background px-4 py-1.5 text-xs font-medium text-foreground transition-transform ${t > 2300 ? "-translate-y-0.5" : ""}`}
            >
              Edit {selected.length} together
            </span>
          </div>
        )}

        {reviewing && (
          <div className="border-b border-border bg-card px-4 py-3.5 sm:px-5">
            <p className="text-sm font-medium">
              Review: Status → <span className="text-primary">In review</span>
            </p>
            <ul className="mt-2 space-y-1 text-xs">
              {ROWS.filter((r) => [1, 3, 4].includes(r.id)).map((r) => (
                <li key={r.id} className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate">{r.title}</span>
                  <span className="text-muted-foreground line-through decoration-foreground/30">
                    Draft
                  </span>
                  <span>→</span>
                  <span className="rounded-full bg-blush px-2 py-0.5 font-medium">In review</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-end gap-2">
              <span className="rounded-full px-3 py-1.5 text-xs text-muted-foreground">Back</span>
              <span
                ref={target("apply")}
                className="flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground"
              >
                {applying ? (
                  <>
                    <Spinner /> Applying…
                  </>
                ) : (
                  "Apply to 3 sections"
                )}
              </span>
            </div>
          </div>
        )}

        {applied && (
          <div className="flex items-center gap-3 border-b border-border bg-[oklch(0.95_0.04_155)] px-4 py-2.5 text-xs sm:px-5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[oklch(0.65_0.14_155)] text-[10px] text-white">
              ✓
            </span>
            <span>
              <span className="font-medium">3 sections updated</span> · Status set to In review
            </span>
            <span className="ml-auto rounded-full border border-foreground/20 px-3 py-1 font-medium">
              Undo
            </span>
          </div>
        )}

        <ul className="flex-1 overflow-hidden">
          {ROWS.map((row) => {
            const isSelected = selected.includes(row.id);
            const changed = applied && [1, 3, 4].includes(row.id);
            const status: Status = changed ? "In review" : row.status;
            return (
              <li
                key={row.id}
                className={`flex items-center gap-3 border-b border-border px-4 py-2.5 transition-colors duration-500 sm:px-5 ${isSelected ? "bg-primary/10" : changed && t < DURATION - 2500 ? "bg-secondary/60" : ""}`}
              >
                <span
                  ref={row.id === 4 ? target("row-4") : undefined}
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded-[4px] text-[10px] ${isSelected ? "bg-primary text-primary-foreground" : "border border-input bg-card"}`}
                >
                  {isSelected ? "✓" : ""}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{row.title}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {row.proposal} · {row.owner}
                    {row.status === "Submitted" && " · 🔒 locked"}
                  </span>
                </span>
                <span
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${statusTone[status]}`}
                >
                  {status}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </DemoStage>
  );
}
