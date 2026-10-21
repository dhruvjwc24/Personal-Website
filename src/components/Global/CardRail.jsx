import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, "0");

const Arrow = ({ flip }) => (
  <svg viewBox="0 0 24 24" className={`h-4 w-4 ${flip ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Horizontal, scroll-snapped card rail. Trackpads and touch swipe natively;
// mouse users can drag, use the arrow buttons, or the keyboard.
const CardRail = ({ items, renderCard, label }) => {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const cards = () => Array.from(trackRef.current?.children ?? []);

  // Distance from the rail's left edge to where a snapped card sits.
  const snapOffset = () => parseFloat(getComputedStyle(trackRef.current).scrollPaddingLeft) || 0;

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });

    const offset = snapOffset();
    let nearest = 0;
    let best = Infinity;
    cards().forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - offset - el.scrollLeft);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    // At the far right several cards may be fully visible; treat the last one as active.
    setActive(el.scrollLeft > max - 4 ? items.length - 1 : nearest);
  }, [items.length]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = (i) => {
    const el = trackRef.current;
    const card = cards()[Math.max(0, Math.min(items.length - 1, i))];
    if (el && card) el.scrollTo({ left: card.offsetLeft - snapOffset(), behavior: "smooth" });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  // Mouse drag-to-scroll. Touch and trackpad already scroll natively, so only mice opt in.
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false, lastX: e.clientX, v: 0 };
  };

  const onPointerMove = (e) => {
    const card = e.target.closest?.(".lux-card");
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }

    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      trackRef.current.classList.add("is-dragging");
      trackRef.current.setPointerCapture(e.pointerId);
    }
    if (d.moved) {
      d.v = e.clientX - d.lastX;
      d.lastX = e.clientX;
      trackRef.current.scrollLeft = d.left - dx;
    }
  };

  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    // Settle on the nearest card, or the next one over in the direction of a flick.
    // Measure before re-enabling snap, which would otherwise jump scrollLeft first.
    const el = trackRef.current;
    const offset = snapOffset();
    const stops = cards().map((card) => card.offsetLeft - offset);
    const x = el.scrollLeft;
    el.classList.remove("is-dragging");
    let target = stops.reduce((best, p, i) => (Math.abs(p - x) < Math.abs(stops[best] - x) ? i : best), 0);
    if (d.v < -6) {
      const next = stops.findIndex((p) => p > x + 2);
      target = next === -1 ? stops.length - 1 : next;
    }
    if (d.v > 6) target = stops.reduce((last, p, i) => (p < x - 2 ? i : last), 0);
    goTo(target);
    // Swallow the click that follows a drag so links inside cards don't fire.
    const swallow = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
    };
    el.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);
  };

  return (
    <div>
      <div className="container mb-8 flex items-center gap-6">
        <p className="eyebrow hidden sm:block">Swipe or drag</p>
        <div className="hairline relative h-px flex-1 border-t">
          <motion.div
            className="absolute left-0 top-[-1px] h-px bg-gilt"
            animate={{ width: `${Math.max(progress, 1 / items.length) * 100}%` }}
            transition={{ duration: 0.4, ease }}
          />
        </div>
        <p className="font-mono text-xs tabular-nums tracking-widest">
          <span>{pad(active + 1)}</span>
          <span className="text-dim"> / {pad(items.length)}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" className="rail-btn" onClick={() => goTo(active - 1)} disabled={edges.start} aria-label={`Previous ${label}`}>
            <Arrow flip />
          </button>
          <button type="button" className="rail-btn" onClick={() => goTo(active + 1)} disabled={edges.end} aria-label={`Next ${label}`}>
            <Arrow />
          </button>
        </div>
      </div>

      <motion.div
        ref={trackRef}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09 } } }}
        className="rail relative focus:outline-none"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onScroll={update}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => drag.current && !drag.current.moved && (drag.current = null)}
        onDragStart={(e) => e.preventDefault()}
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="flex w-[86vw] sm:w-[520px] lg:w-[580px]"
            variants={{
              hidden: { opacity: 0, x: 80 },
              shown: { opacity: 1, x: 0, transition: { duration: 1.2, ease } },
            }}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            {renderCard(item, i)}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default CardRail;
