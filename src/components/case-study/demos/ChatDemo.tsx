import {
  cursorAt,
  DemoStage,
  streamText,
  useDemoClock,
  useTargets,
  type CursorStep,
} from "./DemoLoop";

/**
 * Looping demo of a streaming, multi-chat writing assistant.
 * Fictional firm, project, and content. Three clicks: a suggested prompt,
 * a rewrite action, then a new conversation.
 */

const DURATION = 13500;

const T = {
  send1: 1400,
  stream1: 2000,
  done1: 4700,
  send2: 6100,
  stream2: 6600,
  done2: 8500,
  newChat: 10400,
};

const STEPS: CursorStep[] = [
  { at: 300, target: "chip", clickAt: T.send1 - 100 },
  { at: 5100, target: "shorter", clickAt: T.send2 - 100 },
  { at: 9300, target: "new", clickAt: T.newChat - 100 },
];

const REPLY_1 =
  "Here's a first pass:\n\nHarbor & Pine has spent fifteen years designing public spaces that communities actually use. For the Riverside Library renovation, we propose a phased approach that keeps the library open throughout construction, opens the ground floor to the river, and adds flexible rooms for after-school programs.";

const REPLY_2 =
  "Shorter version:\n\nHarbor & Pine designs public spaces people use. For Riverside, we'll keep the library open during construction and connect it to the river, with a team that has done this before.";

const SUGGESTIONS = ["Draft an executive summary", "Summarise the RFP", "Suggest win themes"];

export function ChatDemo() {
  const clock = useDemoClock(DURATION, 8800);
  const { t } = clock;
  const { target, elements } = useTargets();

  const fresh = t < T.send1 || t >= T.newChat;
  const streaming = (t >= T.send1 && t < T.done1) || (t >= T.send2 && t < T.done2);

  const chats =
    t >= T.newChat
      ? [
          { title: "New conversation", active: true },
          { title: "Riverside · exec summary" },
          { title: "Team bios" },
        ]
      : t >= T.send1
        ? [
            { title: "Riverside · exec summary", active: true, busy: streaming },
            { title: "Team bios" },
            { title: "Quick question" },
          ]
        : [
            { title: "New conversation", active: true },
            { title: "Team bios" },
            { title: "Quick question" },
          ];

  return (
    <DemoStage
      clock={clock}
      elements={elements}
      cursor={cursorAt(t, STEPS)}
      className="h-[26rem] bg-background/60 text-left"
      label="Looping demo: a suggested prompt is clicked and the reply streams in word by word, then the reply is rewritten shorter, then a new conversation is started."
    >
      <div className="grid h-full grid-cols-1 sm:grid-cols-[12.5rem_minmax(0,1fr)]">
        <aside className="hidden flex-col border-r border-border bg-card/60 p-3 sm:flex">
          <p className="px-1 pb-3 font-display text-sm font-semibold tracking-[-0.02em]">
            Pursuit assistant
          </p>
          <span className="rounded-full bg-foreground px-4 py-2 text-center text-xs font-medium text-background">
            + New conversation
          </span>
          <p className="mt-5 px-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Recent
          </p>
          <ul className="mt-2 space-y-1">
            {chats.map((chat) => (
              <li
                key={chat.title}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs ${chat.active ? "bg-muted font-medium" : "text-muted-foreground"}`}
              >
                <span className="min-w-0 flex-1 truncate">{chat.title}</span>
                {"busy" in chat && chat.busy && (
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />
                )}
              </li>
            ))}
          </ul>
        </aside>

        <section className="flex min-h-0 flex-col">
          <header className="flex items-center gap-3 border-b border-border px-4 py-3">
            <p className="min-w-0 flex-1 truncate font-display text-sm font-medium tracking-[-0.02em]">
              {chats[0]!.title}
            </p>
            <span
              ref={target("new")}
              className="rounded-full border border-border bg-card px-3 py-1 text-[11px]"
            >
              + New
            </span>
          </header>

          <div className="flex min-h-0 flex-1 flex-col justify-end gap-4 overflow-hidden px-4 py-4 sm:px-5">
            {fresh ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blush font-serif text-lg italic text-primary">
                  ✦
                </span>
                <p className="mt-3 font-display text-base font-medium tracking-[-0.02em]">
                  What are we writing today?
                </p>
                <div className="mt-4 flex max-w-sm flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <span
                      key={s}
                      ref={i === 0 ? target("chip") : undefined}
                      className={`rounded-2xl border bg-card px-3.5 py-2 text-xs ${i === 0 && t > 600 && t < T.send1 ? "border-primary/60 bg-blush/40" : "border-border"}`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <UserBubble>Draft an executive summary</UserBubble>
                <Reply
                  text={streamText(REPLY_1, t, T.stream1, T.done1)}
                  thinking={t < T.stream1}
                  streaming={t < T.done1}
                />
                {t >= T.done1 && t < T.send2 && (
                  <div className="-mt-2 flex flex-wrap gap-1.5">
                    <Action>Copy</Action>
                    <Action ref={target("shorter")} hot={t > 5700}>
                      Make it shorter
                    </Action>
                    <Action>More formal</Action>
                  </div>
                )}
                {t >= T.send2 && (
                  <>
                    <UserBubble>Make it shorter</UserBubble>
                    <Reply
                      text={streamText(REPLY_2, t, T.stream2, T.done2)}
                      thinking={t < T.stream2}
                      streaming={t < T.done2}
                    />
                  </>
                )}
              </>
            )}
          </div>

          <div className="border-t border-border p-3">
            <div className="flex items-center gap-2 rounded-full border border-input bg-card px-4 py-2 text-sm text-muted-foreground">
              <span className="flex-1">
                {streaming ? "Waiting for the reply…" : "Ask about the pursuit…"}
              </span>
              {streaming ? (
                <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-foreground">
                  ■ Stop
                </span>
              ) : (
                <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground/30 text-xs text-background">
                  ↑
                </span>
              )}
            </div>
          </div>
        </section>
      </div>
    </DemoStage>
  );
}

function UserBubble({ children }: { children: string }) {
  return (
    <div className="ml-auto max-w-[85%] shrink-0 rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
      {children}
    </div>
  );
}

function Reply({
  text,
  thinking,
  streaming,
}: {
  text: string;
  thinking: boolean;
  streaming: boolean;
}) {
  if (thinking) {
    return (
      <div className="flex w-fit shrink-0 items-center gap-2 rounded-2xl rounded-tl-md bg-muted px-4 py-3 text-xs text-muted-foreground">
        <span className="flex gap-1">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary [animation-delay:200ms]" />
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary [animation-delay:400ms]" />
        </span>
        Reading the RFP…
      </div>
    );
  }
  return (
    <div className="max-w-[92%] shrink-0 whitespace-pre-line rounded-2xl rounded-tl-md bg-muted px-4 py-3 text-sm leading-relaxed">
      {text}
      {streaming && (
        <span className="stream-caret ml-0.5 inline-block h-4 w-[3px] translate-y-0.5 rounded-full bg-primary" />
      )}
    </div>
  );
}

function Action({
  children,
  hot,
  ref,
}: {
  children: string;
  hot?: boolean;
  ref?: (el: HTMLElement | null) => void;
}) {
  return (
    <span
      ref={ref}
      className={`rounded-full border px-2.5 py-1 text-[11px] ${hot ? "border-primary/60 bg-blush/40 text-foreground" : "border-border text-muted-foreground"}`}
    >
      {children}
    </span>
  );
}
