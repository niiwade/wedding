"use client";

import { useState } from "react";
import { venue } from "@/lib/content";

export default function CopyAddress() {
  const [msg, setMsg] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(venue.address);
      setMsg("Address copied.");
    } catch {
      setMsg(venue.address);
    }
  };
  return (
    <>
      <button className="btn" type="button" onClick={copy}>
        Copy Venue Address
      </button>
      <p className="note" aria-live="polite" style={{ marginTop: 8 }}>
        {msg}
      </p>
    </>
  );
}
