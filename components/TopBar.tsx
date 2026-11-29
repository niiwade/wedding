"use client";

import { useState } from "react";
import { couple } from "@/lib/content";

const LINKS = [
  ["#story", "Our Story"],
  ["#ceremony", "The Day"],
  ["#details", "Event Details"],
  ["#travel", "Travel"],
  ["#menu-sec", "The Menu"],
  ["#todo", "Things to Do"],
  ["#registry", "Registry"],
  ["#rsvp", "Reply"],
  ["#guests", "Guest List"],
] as const;

export default function TopBar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="bar">
        <button className="tbtn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          Menu
        </button>
        <a className="mono" href="#top" aria-label="Back to top">
          {couple.monogram}
        </a>
        <a className="tbtn r" href="#rsvp">
          RSVP
        </a>
        <div id="readbar" aria-hidden="true" />
      </header>
      <nav id="menu" className={open ? "on" : undefined} aria-label="Sections">
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
