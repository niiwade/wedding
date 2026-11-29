"use client";

import { useEffect, useRef, useState } from "react";
import { dateText, weddingDate } from "@/lib/content";

const LABEL = "Scratch to reveal the date";

function useCountdown(target: Date) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return null;
  let ms = Math.max(0, target.getTime() - now);
  const d = Math.floor(ms / 864e5);
  ms -= d * 864e5;
  const h = Math.floor(ms / 36e5);
  ms -= h * 36e5;
  const m = Math.floor(ms / 6e4);
  const s = Math.floor((ms - m * 6e4) / 1e3);
  return { d, h, m, s };
}

/** A scratch-off panel over the date, followed by a live countdown. */
export default function DateReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [removed, setRemoved] = useState(false);
  const cd = useCountdown(weddingDate);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || revealed) return;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const paint = () => {
      const r = cv.getBoundingClientRect();
      if (!r.width) return;
      const dpr = window.devicePixelRatio || 1;
      cv.width = r.width * dpr;
      cv.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, "#a59c84");
      g.addColorStop(0.5, "#cfc7b0");
      g.addColorStop(1, "#9b927a");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, r.width, r.height);
      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-script").trim() || "cursive";
      let size = 34;
      do {
        ctx.font = `${size}px ${family}, cursive`;
        size -= 1;
      } while (ctx.measureText(LABEL).width > r.width - 28 && size > 14);
      ctx.fillStyle = "#fbf6ec";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(LABEL, r.width / 2, r.height / 2);
    };

    const ro = new ResizeObserver(paint);
    ro.observe(cv);
    document.fonts?.ready.then(paint);

    let down = false;
    let moves = 0;
    const scratch = (e: PointerEvent) => {
      if (!down) return;
      const r = cv.getBoundingClientRect();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2);
      ctx.fill();
      if (++moves % 12 === 0) {
        const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
        let clear = 0;
        let total = 0;
        for (let i = 3; i < data.length; i += 64) {
          total++;
          if (data[i] === 0) clear++;
        }
        if (clear / total > 0.5) setRevealed(true);
      }
    };
    const onDown = (e: PointerEvent) => {
      down = true;
      cv.setPointerCapture(e.pointerId);
      scratch(e);
    };
    const onUp = () => (down = false);
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", scratch);
    cv.addEventListener("pointerup", onUp);
    return () => {
      ro.disconnect();
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointermove", scratch);
      cv.removeEventListener("pointerup", onUp);
    };
  }, [revealed]);

  useEffect(() => {
    if (!revealed) return;
    const id = window.setTimeout(() => setRemoved(true), 850);
    return () => clearTimeout(id);
  }, [revealed]);

  const units: [string, string][] = cd
    ? [
        [String(cd.d), "Days"],
        [String(cd.h), "Hours"],
        [String(cd.m).padStart(2, "0"), "Minutes"],
        [String(cd.s).padStart(2, "0"), "Seconds"],
      ]
    : [
        ["–", "Days"],
        ["–", "Hours"],
        ["–", "Minutes"],
        ["–", "Seconds"],
      ];

  return (
    <>
      <div className="seal" data-reveal="up">
        <div>
          <b>{dateText.long}</b>
          <span className="it">{dateText.time}</span>
        </div>
        {!removed && <canvas ref={canvasRef} id="scratch" aria-hidden="true" style={revealed ? { opacity: 0 } : undefined} />}
      </div>
      {!revealed && (
        <button id="reveal" type="button" onClick={() => setRevealed(true)}>
          Reveal the date without scratching
        </button>
      )}
      <div className="count" aria-live="off" data-reveal="up">
        {units.map(([v, l]) => (
          <div key={l}>
            <b>{v}</b>
            <span className="caps">{l}</span>
          </div>
        ))}
      </div>
    </>
  );
}
