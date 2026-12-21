import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { TITLES } from "@/lib/content";

export function TypedTitles() {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState<number>(TITLES[0].length);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const title = TITLES[index] ?? TITLES[0];

  useEffect(() => {
    if (!playing) return;
    const atEnd = !deleting && count === title.length;
    const atStart = deleting && count === 0;
    const id = setTimeout(
      () => {
        if (atEnd) setDeleting(true);
        else if (atStart) {
          setDeleting(false);
          setIndex((i) => (i + 1) % TITLES.length);
        } else setCount((c) => c + (deleting ? -1 : 1));
      },
      atEnd ? 1800 : atStart ? 350 : deleting ? 28 : 60,
    );
    return () => clearTimeout(id);
  }, [playing, deleting, count, title.length]);

  return (
    <p className="flex items-center gap-2 text-base font-medium text-foreground lg:text-lg">
      <span aria-hidden="true">
        {title.slice(0, count)}
        <span className="caret" />
      </span>
      <span className="sr-only">{TITLES.join(", ")}</span>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause title animation" : "Play title animation"}
        className="grid size-6 shrink-0 place-items-center rounded-full border border-foreground/40 text-foreground/80 transition-colors hover:bg-foreground/15"
      >
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </p>
  );
}
