"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!<>-_/[]{}=+*^?#";

// The hero role line animates in with a scramble, as on the live site.
// The real text reserves the space; the animating copy is laid over it.
export default function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const settle = () => {
      el.textContent = text;
    };

    const run = () => {
      const root = document.documentElement;
      if (root.dataset.motion === "off" || root.classList.contains("no-anim")) {
        settle();
        return;
      }
      const total = 26;
      let frame = 0;
      const tick = () => {
        frame += 1;
        const p = frame / total;
        el.textContent = text
          .split("")
          .map((c, i) => {
            if (c === " ") return " ";
            const reveal = i / Math.max(1, text.length);
            if (p >= 1 || p > reveal + 0.25) return c;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");
        if (p < 1) raf = requestAnimationFrame(tick);
        else settle();
      };
      tick();
    };

    run();
    window.addEventListener("motionchange", run);
    window.addEventListener("resize", settle);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("motionchange", run);
      window.removeEventListener("resize", settle);
    };
  }, [text]);

  return (
    <span className={"relative inline-block whitespace-pre-wrap " + (className ?? "")}>
      <span className="invisible">{text}</span>
      <span className="absolute inset-0" aria-hidden="true" ref={ref}>
        {text}
      </span>
    </span>
  );
}
