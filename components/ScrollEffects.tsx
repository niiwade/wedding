"use client";

import { useEffect } from "react";

/**
 * Scroll animation for the whole page.
 * - Elements marked data-reveal="up" | "l" | "r" | "z" fade and move into place as they scroll into view.
 *   Siblings with data-reveal are staggered.
 * - The embossed frame (data-emboss) turns into place.
 * - The hero photo moves with a parallax effect and the names drift apart (desktop only).
 * - A thin line under the top bar shows reading progress.
 * Everything is visible without JavaScript, and motion is skipped when the visitor prefers reduced motion.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    const embossed = Array.from(document.querySelectorAll<HTMLElement>("[data-emboss]"));

    if (!reduce && "IntersectionObserver" in window) {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      els.forEach((el) => {
        const kind = el.dataset.reveal ?? "up";
        const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => (c as HTMLElement).dataset?.reveal) : [el];
        el.style.setProperty("--d", `${Math.min(siblings.indexOf(el), 6) * 0.12}s`);
        el.classList.add("sr");
        if (kind !== "up") el.classList.add(kind);
      });
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      [...els, ...embossed].forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      embossed.forEach((el) => el.classList.add("in"));
    }

    const media = document.querySelector<HTMLElement>(".hero-media");
    const hl = document.querySelector<HTMLElement>(".hl");
    const hr = document.querySelector<HTMLElement>(".hr");
    const hb = document.querySelector<HTMLElement>(".hb");
    const bar = document.getElementById("readbar");
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (y >= max - 4) document.querySelectorAll(".sr:not(.in)").forEach((e) => e.classList.add("in"));

      const parts = [media, hl, hr, hb];
      if (reduce || window.innerWidth <= 700) {
        parts.forEach((p) => p && (p.style.transform = "", p.style.opacity = ""));
        return;
      }
      const vh = window.innerHeight;
      if (y > vh * 1.2) return;
      const fade = String(Math.max(0, 1 - y / (vh * 0.6)));
      if (media) media.style.transform = `translateY(${y * 0.3}px) scale(${1.04 + (y / vh) * 0.08})`;
      if (hl) (hl.style.transform = `translateX(${-y * 0.25}px)`), (hl.style.opacity = fade);
      if (hr) (hr.style.transform = `translateX(${y * 0.25}px)`), (hr.style.opacity = fade);
      if (hb) (hb.style.transform = `translateY(${y * 0.15}px)`), (hb.style.opacity = fade);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
