import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

/**
 * A GIF-like, auto-playing loop: a scripted timeline with a fake cursor that
 * clicks through a few steps of a fictional UI. Each demo derives what to show
 * from `t` (ms since the loop started).
 *
 * - Pauses when off screen, and has a visible pause button.
 * - With reduced motion, it shows a single still frame (`posterAt`) and no cursor.
 */

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function useDemoClock(duration: number, posterAt: number) {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [t, setT] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !visible) return;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const delta = now - last;
      // ~30fps is plenty for a GIF-like loop.
      if (delta >= 33) {
        last = now;
        setT((prev) => (prev + Math.min(delta, 100)) % duration);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, paused, visible, duration]);

  return { t: reduced ? posterAt : t, reduced, paused, setPaused, stageRef, duration };
}

/** Register named elements the cursor can move to. */
export function useTargets() {
  const elements = useRef(new Map<string, HTMLElement>());
  const target = useCallback(
    (name: string) => (el: HTMLElement | null) => {
      if (el) elements.current.set(name, el);
      else elements.current.delete(name);
    },
    [],
  );
  return { target, elements };
}

export type CursorStep = { at: number; target: string; clickAt?: number };

/** Which target the cursor is heading to at time t, and whether it's mid-click. */
export function cursorAt(t: number, steps: CursorStep[]) {
  let current: CursorStep | undefined;
  for (const step of steps) if (t >= step.at) current = step;
  const pressed = steps.some(
    (step) => step.clickAt !== undefined && t >= step.clickAt && t < step.clickAt + 260,
  );
  return { target: current?.target ?? null, pressed };
}

/** Text revealed so far, streamed between `start` and `end`, breaking on words. */
export function streamText(text: string, t: number, start: number, end: number) {
  if (t <= start) return "";
  if (t >= end) return text;
  let cut = Math.floor(((t - start) / (end - start)) * text.length);
  while (cut < text.length && !/\s/.test(text[cut]!)) cut++;
  return text.slice(0, cut);
}

export function DemoStage({
  clock,
  label,
  cursor,
  elements,
  children,
  className = "",
}: {
  clock: ReturnType<typeof useDemoClock>;
  label: string;
  cursor: { target: string | null; pressed: boolean };
  elements: RefObject<Map<string, HTMLElement>>;
  children: ReactNode;
  className?: string;
}) {
  const { t, reduced, paused, setPaused, stageRef, duration } = clock;
  // Fade out and back in around the loop point, like the seam of a GIF.
  const fading = !reduced && (t > duration - 450 || t < 250);

  return (
    <div>
      <div ref={stageRef} className={`relative overflow-hidden ${className}`}>
        <div role="img" aria-label={label} className="h-full">
          <div
            aria-hidden
            className={`pointer-events-none h-full select-none transition-opacity duration-300 ${fading ? "opacity-0" : "opacity-100"}`}
          >
            {children}
          </div>
        </div>
        {!reduced && (
          <FakeCursor stageRef={stageRef} elements={elements} {...cursor} t={t} hidden={fading} />
        )}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
        <span>
          {reduced ? "Still frame (reduced motion is on)" : "Looping demo · fictional data"}
        </span>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="rounded-full px-2.5 py-1 font-medium hover:bg-muted hover:text-foreground"
          >
            {paused ? "▶ Play" : "❚❚ Pause"}
            <span className="sr-only"> demo animation</span>
          </button>
        )}
      </div>
    </div>
  );
}

function FakeCursor({
  stageRef,
  elements,
  target,
  pressed,
  hidden,
  t,
}: {
  stageRef: RefObject<HTMLDivElement | null>;
  elements: RefObject<Map<string, HTMLElement>>;
  target: string | null;
  pressed: boolean;
  hidden: boolean;
  t: number;
}) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  // Re-measure every frame: targets can appear or shift as the demo plays.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const el = target ? elements.current?.get(target) : undefined;
    if (!stage || !el) return;
    const s = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = Math.round(r.left - s.left + Math.min(r.width * 0.5, 60));
    const y = Math.round(r.top - s.top + r.height * 0.55);
    setPos((prev) => (prev && prev.x === x && prev.y === y ? prev : { x, y }));
  }, [target, t, stageRef, elements]);

  const start = {
    x: (stageRef.current?.clientWidth ?? 600) * 0.62,
    y: (stageRef.current?.clientHeight ?? 400) * 0.8,
  };
  const p = pos ?? start;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute left-0 top-0 z-10 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.45,0,0.2,1)] ${hidden ? "opacity-0" : "opacity-100"}`}
      style={{ transform: `translate(${p.x}px, ${p.y}px)` }}
    >
      <span
        className={`absolute -left-4 -top-4 h-8 w-8 rounded-full bg-primary/30 transition-[transform,opacity] duration-200 ${pressed ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      />
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        className={`relative -translate-x-[3px] -translate-y-[2px] drop-shadow transition-transform duration-150 ${pressed ? "scale-90" : ""}`}
      >
        <path
          d="M4 2.5 L4 18 L8.2 14 L11 20 L13.6 18.8 L10.9 13 L16.5 13 Z"
          fill="var(--foreground)"
          stroke="var(--card)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-3 w-3 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin ${className}`}
    />
  );
}
