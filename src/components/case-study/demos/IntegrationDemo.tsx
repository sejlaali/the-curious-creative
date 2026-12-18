import {
  cursorAt,
  DemoStage,
  Spinner,
  useDemoClock,
  useTargets,
  type CursorStep,
} from "./DemoLoop";

/**
 * Looping demo of a document-integration setup: connect a provider, choose
 * folders, sync, and land on a connected view. "Filebird", "Driftbox" and
 * "Cinder" are fictional.
 */

const DURATION = 12000;

const T = { connect: 1300, folders: 2600, sync: 4300, connected: 6300 };

const STEPS: CursorStep[] = [
  { at: 300, target: "connect", clickAt: T.connect - 100 },
  { at: 3100, target: "sync", clickAt: T.sync - 100 },
];

const FOLDERS = [
  { name: "Proposals / 2026", files: 3 },
  { name: "Team bios", files: 2 },
  { name: "Project sheets", files: 2 },
];

const FILES = [
  { name: "Riverside Library – draft v3.docx", type: "DOC", folder: "Proposals / 2026" },
  { name: "Harbor Point Ferry Terminal.pdf", type: "PDF", folder: "Proposals / 2026" },
  { name: "Maya Okafor – CV.docx", type: "DOC", folder: "Team bios" },
  { name: "Northgate Community Centre.pdf", type: "PDF", folder: "Project sheets" },
];

export function IntegrationDemo() {
  const clock = useDemoClock(DURATION, 9000);
  const { t } = clock;
  const { target, elements } = useTargets();

  const screen =
    t >= T.connected
      ? "connected"
      : t >= T.sync
        ? "syncing"
        : t >= T.folders
          ? "folders"
          : "provider";
  const connecting = screen === "provider" && t >= T.connect;
  const progress =
    screen === "syncing" ? Math.min(100, ((t - T.sync) / (T.connected - T.sync - 200)) * 100) : 0;

  const status =
    screen === "connected"
      ? { label: "Connected", tone: "bg-[oklch(0.65_0.14_155)]" }
      : screen === "syncing"
        ? { label: "Syncing", tone: "bg-primary pulse-dot" }
        : connecting
          ? { label: "Connecting", tone: "bg-primary pulse-dot" }
          : screen === "folders"
            ? { label: "Signed in", tone: "bg-primary" }
            : { label: "Not connected", tone: "bg-input" };

  const stepIndex = screen === "provider" ? 0 : screen === "folders" ? 1 : 2;

  return (
    <DemoStage
      clock={clock}
      elements={elements}
      cursor={cursorAt(t, STEPS)}
      className="h-[26rem] bg-background/60 text-left"
      label="Looping demo: a fictional document provider is connected, folders are chosen, documents sync with a progress bar, and the connected documents are listed with a Connected status."
    >
      <div className="grid h-full grid-cols-1 sm:grid-cols-[12.5rem_minmax(0,1fr)]">
        <aside className="hidden border-r border-border bg-card/60 p-4 sm:block">
          <p className="font-display text-sm font-semibold tracking-[-0.02em]">Cinder workspace</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Settings · Integrations</p>
          <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-border bg-card p-3">
            <span
              className={`grid h-9 w-9 place-items-center rounded-xl font-display text-xs font-semibold ${t >= T.connect ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}
            >
              {t >= T.connect ? "Fb" : "?"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">
                {t >= T.connect ? "Filebird" : "Document provider"}
              </p>
              <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className={`h-1.5 w-1.5 rounded-full ${status.tone}`} />
                {status.label}
              </p>
            </div>
          </div>
          <ol className="mt-5 space-y-1">
            {["Connect", "Choose folders", "Sync"].map((label, index) => {
              const state =
                screen === "connected" || index < stepIndex
                  ? "done"
                  : index === stepIndex
                    ? "current"
                    : "todo";
              return (
                <li
                  key={label}
                  className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs ${state === "current" ? "bg-muted font-medium" : "text-muted-foreground"}`}
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${state === "done" ? "bg-foreground text-background" : state === "current" ? "border border-primary text-primary" : "border border-input"}`}
                  >
                    {state === "done" ? "✓" : index + 1}
                  </span>
                  {label}
                </li>
              );
            })}
          </ol>
        </aside>

        <section className="flex min-h-0 flex-col overflow-hidden p-5 sm:p-6">
          {screen === "provider" && (
            <>
              <p className="font-display text-lg font-semibold tracking-[-0.03em]">
                Bring your documents into Cinder
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Connect a document provider. Read-only, and only the folders you choose.
              </p>
              <div className="mt-5 space-y-2.5">
                {[
                  {
                    name: "Filebird",
                    mark: "Fb",
                    tone: "bg-foreground text-background",
                    blurb: "Team file storage",
                  },
                  {
                    name: "Driftbox",
                    mark: "Db",
                    tone: "bg-muted",
                    blurb: "Shared sites & libraries",
                  },
                ].map((p, i) => (
                  <div
                    key={p.name}
                    className={`flex items-center gap-3 rounded-2xl border bg-card p-3.5 ${i === 0 && t > 900 ? "border-primary/50" : "border-border"}`}
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl font-display text-sm font-semibold ${p.tone}`}
                    >
                      {p.mark}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{p.name}</span>
                      <span className="block text-xs text-muted-foreground">{p.blurb}</span>
                    </span>
                    <span
                      ref={i === 0 ? target("connect") : undefined}
                      className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ${i === 0 ? "bg-foreground text-background" : "border border-border"}`}
                    >
                      {i === 0 && connecting ? (
                        <>
                          <Spinner /> Waiting…
                        </>
                      ) : (
                        "Connect"
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {screen === "folders" && (
            <>
              <p className="font-display text-lg font-semibold tracking-[-0.03em]">
                Choose what to share
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                We've picked the folders proposal teams use most.
              </p>
              <ul className="mt-4 space-y-2">
                {FOLDERS.map((f) => (
                  <li
                    key={f.name}
                    className="flex items-center gap-3 rounded-2xl border border-foreground/20 bg-card px-4 py-2.5 text-sm"
                  >
                    <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-primary text-[10px] text-primary-foreground">
                      ✓
                    </span>
                    <span className="flex-1">{f.name}</span>
                    <span className="text-xs text-muted-foreground">{f.files} files</span>
                  </li>
                ))}
                <li className="flex items-center gap-3 rounded-2xl border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground">
                  <span className="h-4 w-4 rounded-[4px] border border-input" />
                  <span className="flex-1">Finance (no access)</span>
                </li>
              </ul>
              <div className="mt-auto flex justify-end pt-4">
                <span
                  ref={target("sync")}
                  className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background"
                >
                  Start sync
                </span>
              </div>
            </>
          )}

          {screen === "syncing" && (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <p className="font-display text-lg font-semibold tracking-[-0.03em]">
                Syncing your documents
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {Math.round((progress / 100) * 7)} of 7 files
              </p>
              <div className="mt-5 h-2 w-full max-w-xs overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {screen === "connected" && (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold tracking-[-0.03em]">
                    Filebird is connected
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    7 files from 3 folders · synced just now
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs sm:inline">
                  ↻ Sync now
                </span>
              </div>
              <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {FILES.map((file, i) => (
                  <li
                    key={file.name}
                    className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-[opacity,transform] duration-500 ${t >= T.connected + 150 + i * 180 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted text-[9px] font-medium text-muted-foreground">
                      {file.type}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{file.name}</span>
                      <span className="block text-[11px] text-muted-foreground">{file.folder}</span>
                    </span>
                    <span className="hidden text-[11px] text-[oklch(0.5_0.12_155)] sm:inline">
                      Synced
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </DemoStage>
  );
}
