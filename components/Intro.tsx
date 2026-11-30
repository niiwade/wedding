"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Stage = "playing" | "fading" | "gone" | "removed";

/** Full-screen video reveal that plays before showing the site. */
export default function Intro() {
  const [stage, setStage] = useState<Stage>("playing");
  const videoRef = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    setStage((current: Stage) => {
      if (current !== "playing") return current; // Guard against double-call
      document.body.style.overflow = "";
      timers.current.push(
        window.setTimeout(() => setStage("gone"), 900),
        window.setTimeout(() => setStage("removed"), 1200)
      );
      return "fading";
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const list = timers.current;
    return () => {
      document.body.style.overflow = "";
      list.forEach(clearTimeout);
    };
  }, []);

  // Handle reduced motion preference
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
    }
  }, [finish]);

  const skip = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    finish();
  };

  if (stage === "removed") return null;

  return (
    <div
      id="intro"
      className={`video-intro${stage === "fading" || stage === "gone" ? " gone" : ""}`}
      role="dialog"
      aria-label="Welcome"
    >
      <button id="skip" className="tbtn" type="button" onClick={skip}>
        Skip
      </button>
      <video
        ref={videoRef}
        className="intro-video"
        autoPlay
        muted
        playsInline
        onEnded={finish}
      >
        <source src="/opening-animation.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
