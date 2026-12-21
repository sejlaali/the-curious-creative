import type { ReactNode } from "react";

/**
 * Original, decorative previews of each case-study prototype. They use the same
 * fictional content as the demos so nothing resembles an employer's product screens.
 * Each window sits flush with the bottom of its coloured field, cropped like a screenshot.
 */

function PreviewWindow({
  title,
  aside,
  children,
}: {
  title: string;
  aside: string;
  children: ReactNode;
}) {
  return (
    <div
      className="w-full max-w-lg self-end overflow-hidden rounded-t-lg bg-card text-left text-[13px] text-foreground"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="font-semibold">{title}</span>
        <span className="text-xs text-muted-foreground">{aside}</span>
      </div>
      {children}
    </div>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span
      className={`grid h-4 w-4 shrink-0 place-items-center rounded-[3px] text-[10px] ${on ? "bg-primary text-primary-foreground" : "border border-input"}`}
    >
      {on ? "✓" : ""}
    </span>
  );
}

export function ShredAIPreview() {
  return (
    <PreviewWindow title="Riverside, exec summary" aside="Writing…">
      <div className="space-y-4 px-4 pb-6 pt-4 leading-relaxed">
        <p className="ml-auto w-fit rounded-md bg-primary px-3 py-2 text-primary-foreground">
          Draft an executive summary
        </p>
        <p>
          Harbor &amp; Pine has spent fifteen years designing public spaces that communities
          actually use. For the Riverside Library renovation, we propose a phased approach that
          keeps the library open throughout construction, opens the ground floor to the river, and
          adds flexible rooms
          <span className="stream-caret ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 bg-primary" />
        </p>
      </div>
    </PreviewWindow>
  );
}

export function IntegrationPreview() {
  const folders = [
    { name: "Proposals / 2026", detail: "3 files", on: true },
    { name: "Team bios", detail: "2 files", on: true },
    { name: "Project sheets", detail: "2 files", on: true },
    { name: "Finance", detail: "No access", on: false },
  ];

  return (
    <PreviewWindow title="Choose folders" aside="Filebird, signed in">
      <ul className="divide-y divide-border">
        {folders.map((folder) => (
          <li
            key={folder.name}
            className={`flex items-center gap-3 px-4 py-3 ${folder.on ? "" : "text-muted-foreground"}`}
          >
            <Check on={folder.on} />
            <span className="flex-1">{folder.name}</span>
            <span className="text-xs text-muted-foreground">{folder.detail}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-end border-t border-border px-4 py-3">
        <span className="rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background">
          Sync 7 files
        </span>
      </div>
    </PreviewWindow>
  );
}

export function BulkEditPreview() {
  const rows = [
    { title: "Executive summary", status: "Draft", on: true },
    { title: "Project approach", status: "Approved", on: false },
    { title: "Team & key personnel", status: "Draft", on: true },
    { title: "Relevant experience", status: "Draft", on: true },
  ];

  return (
    <PreviewWindow title="Proposal sections" aside="Riverside Library">
      <div className="flex items-center justify-between bg-foreground px-4 py-2.5 text-background">
        <span>3 selected</span>
        <span className="font-medium">Edit together</span>
      </div>
      <ul className="divide-y divide-border">
        {rows.map((row) => (
          <li
            key={row.title}
            className={`flex items-center gap-3 px-4 py-3 ${row.on ? "bg-primary/5" : ""}`}
          >
            <Check on={row.on} />
            <span className="flex-1">{row.title}</span>
            <span className="text-xs text-muted-foreground">{row.status}</span>
          </li>
        ))}
      </ul>
    </PreviewWindow>
  );
}
