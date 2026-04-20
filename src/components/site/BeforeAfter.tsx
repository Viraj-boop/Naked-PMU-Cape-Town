import { useEffect, useRef, useState } from "react";

interface BeforeAfterProps {
  before: string;
  after: string;
  alt?: string;
}

const BeforeAfter = ({ before, after, alt = "Before and after" }: BeforeAfterProps) => {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const onMove = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  useEffect(() => {
    const move = (e: MouseEvent) => dragging.current && onMove(e.clientX);
    const touch = (e: TouchEvent) => dragging.current && onMove(e.touches[0].clientX);
    const up = () => (dragging.current = false);
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", touch);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", touch);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchend", up);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full aspect-[4/5] sm:aspect-[16/10] overflow-hidden rounded-sm shadow-elegant select-none cursor-ew-resize"
      onMouseDown={(e) => { dragging.current = true; onMove(e.clientX); }}
      onTouchStart={(e) => { dragging.current = true; onMove(e.touches[0].clientX); }}
    >
      <img src={after} alt={`${alt} — after`} className="absolute inset-0 size-full object-cover" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={before}
          alt={`${alt} — before`}
          className="absolute inset-0 size-full object-cover"
          style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }}
          loading="lazy"
        />
      </div>

      <span className="absolute top-4 left-4 text-[10px] tracking-[0.3em] uppercase bg-background/80 backdrop-blur px-3 py-1.5">Before</span>
      <span className="absolute top-4 right-4 text-[10px] tracking-[0.3em] uppercase bg-foreground/80 text-background backdrop-blur px-3 py-1.5">After</span>

      <div
        className="absolute top-0 bottom-0 w-px bg-background/90 shadow-[0_0_0_1px_hsl(var(--gold)/0.5)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-12 rounded-full bg-background shadow-elegant flex items-center justify-center border border-gold/40">
          <span className="text-foreground text-lg">⇆</span>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfter;
