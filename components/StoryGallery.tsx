"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { story } from "@/lib/content";
import QrCode from "./QrCode";

type Upload = { id: number; url: string };

/** Story photos placed alternately left and right, plus guest photo uploads. */
export default function StoryGallery() {
  const [uploads, setUploads] = useState<Upload[]>([]);
  const galRef = useRef<HTMLDivElement>(null);
  const urls = useRef<string[]>([]);

  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const added = files.map((f, i) => {
      const url = URL.createObjectURL(f);
      urls.current.push(url);
      return { id: Date.now() + i, url };
    });
    setUploads((u) => [...added, ...u]);
    e.target.value = "";
    galRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="stagger" ref={galRef}>
        {uploads.map((u) => (
          <figure key={u.id} className="in">
            <div className="ph">
              {/* Guest uploads are local blob URLs, so next/image can't optimise them. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u.url} alt="Photo shared by a guest" />
            </div>
            <figcaption>Shared by a guest, just now</figcaption>
          </figure>
        ))}
        {story.map((s, i) => (
          <figure key={s.src} data-reveal={i % 2 ? "r" : "l"}>
            <div className="ph">
              <Image src={s.src} alt={s.caption} fill sizes="(max-width: 700px) 92vw, 430px" />
            </div>
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="share" data-reveal="up">
        <QrCode />
        <div style={{ textAlign: "left", maxWidth: 380 }}>
          <p className="it">
            On the day, scan the card on your table to add your photos to this page. You can try it now with photos from your device.
          </p>
          <label className="btn" htmlFor="up" style={{ display: "inline-flex" }}>
            Add your photos
            <input id="up" type="file" accept="image/*" multiple hidden onChange={onFiles} />
          </label>
          <p className="note" style={{ marginTop: 8 }}>
            The QR code is an illustration and doesn&apos;t link anywhere.
          </p>
        </div>
      </div>
    </>
  );
}
