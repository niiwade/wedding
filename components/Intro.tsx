"use client";

import { useEffect, useRef, useState } from "react";
import { couple } from "@/lib/content";

type Stage = "closed" | "open" | "low" | "rise" | "gone" | "removed";

/** The sealed envelope shown before the site. Tap the seal to open it. */
export default function Intro() {
  const [stage, setStage] = useState<Stage>("closed");
  const sealRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    sealRef.current?.focus({ preventScroll: true });
    const list = timers.current;
    return () => {
      document.body.style.overflow = "";
      list.forEach(clearTimeout);
    };
  }, []);

  const finish = () => {
    setStage("gone");
    document.body.style.overflow = "";
    timers.current.push(window.setTimeout(() => setStage("removed"), 950));
  };

  const open = () => {
    if (stage !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    setStage("open");
    timers.current.push(
      window.setTimeout(() => setStage("low"), 350),
      window.setTimeout(() => setStage("rise"), 750),
      window.setTimeout(finish, 2100),
    );
  };

  if (stage === "removed") return null;
  const envClass = ["env", stage !== "closed" && "open", ["low", "rise", "gone"].includes(stage) && "low", ["rise", "gone"].includes(stage) && "rise"]
    .filter(Boolean)
    .join(" ");

  return (
    <div id="intro" className={`paper${stage === "gone" ? " gone" : ""}`} role="dialog" aria-label="Your invitation has arrived">
      <button id="skip" className="tbtn" type="button" onClick={finish}>
        Skip
      </button>
      <div className="stage">
        <div className={envClass}>
          <div className="e-back" />
          <div className="e-letter">
            {couple.first} &amp; {couple.second}
            <small>You&apos;re invited</small>
          </div>
          <div className="e-front paper" />
          <div className="e-flap paper" />
          <button id="seal" ref={sealRef} type="button" aria-label="Open the invitation" onClick={open}>
            {couple.monogram}
          </button>
        </div>
        <p className="hint">Tap the seal to open</p>
      </div>
    </div>
  );
}
