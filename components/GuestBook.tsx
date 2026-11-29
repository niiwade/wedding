"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Band } from "./Bands";
import { dateText, mains, sampleGuests, type Guest, type ReplyStatus } from "@/lib/content";

const STORAGE_KEY = "wedding-guests";
const LABEL: Record<ReplyStatus, string> = { yes: "Attending", no: "Declined", pending: "Awaiting reply" };

function loadGuests(): Guest[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (Array.isArray(saved)) return saved;
  } catch {}
  return sampleGuests.map((g) => ({ ...g }));
}

/** Eases from 0 to 1 the first time the element scrolls into view. */
function useCountUp<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) return;
    setK(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / 1200);
          setK(1 - (1 - p) ** 3);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return [ref, k] as const;
}

/** The RSVP form and the couple's live guest dashboard, sharing one guest list. */
export default function GuestBook() {
  const [guests, setGuests] = useState<Guest[]>(() => sampleGuests.map((g) => ({ ...g })));
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | ReplyStatus>("all");
  const [sent, setSent] = useState<Guest | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", att: "yes" as "yes" | "no", party: "1", main: mains[0].value, diet: "", song: "", note: "" });
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [statsRef, k] = useCountUp<HTMLDivElement>();

  useEffect(() => {
    setGuests(loadGuests());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
    } catch {}
  }, [guests, ready]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = form.name.trim();
    const em = form.email.trim();
    if (!n) {
      setError("Please add your name.");
      nameRef.current?.focus();
      return;
    }
    if (em && !/^\S+@\S+\.\S+$/.test(em)) {
      setError("That email doesn't look right.");
      emailRef.current?.focus();
      return;
    }
    setError("");
    const yes = form.att === "yes";
    const rec: Guest = { n, s: form.att, g: yes ? Number(form.party) : 1, m: yes ? form.main : "", d: form.diet.trim() };
    setGuests((list) => {
      const i = list.findIndex((g) => g.n.toLowerCase() === n.toLowerCase());
      if (i < 0) return [rec, ...list];
      const next = [...list];
      next[i] = rec;
      return next;
    });
    setSent(rec);
  };

  const stats = useMemo(() => {
    const yes = guests.filter((g) => g.s === "yes");
    const no = guests.filter((g) => g.s === "no");
    const pending = guests.filter((g) => g.s === "pending");
    const heads = yes.reduce((a, g) => a + (g.g || 1), 0);
    const meals = mains.map((m) => ({ ...m, count: yes.filter((g) => g.m === m.value).reduce((a, g) => a + (g.g || 1), 0) }));
    return { yes, no, pending, heads, meals, total: guests.length || 1 };
  }, [guests]);

  const rows = guests.filter((g) => (filter === "all" || g.s === filter) && g.n.toLowerCase().includes(query.trim().toLowerCase()));
  const maxMeal = Math.max(1, ...stats.meals.map((m) => m.count));
  const replied = Math.round(((guests.length - stats.pending.length) / stats.total) * 100);
  const first = sent?.n.split(" ")[0];
  const sentMain = mains.find((m) => m.value === sent?.m)?.label.toLowerCase();

  return (
    <>
      <Band id="rsvp-band" title="Reply Now" variant="tile" />

      <section className="sec" id="rsvp">
        <div className="wrap">
          <p className="caps center" style={{ marginBottom: 34 }} data-reveal="up">
            {dateText.replyBy}
          </p>

          {sent ? (
            <div className="thanks">
              <h3>{sent.s === "yes" ? `Thank you, ${first}` : `We'll miss you, ${first}`}</h3>
              <p className="it" style={{ marginTop: 8 }}>
                {sent.s === "yes"
                  ? `A party of ${sent.g}, with ${sentMain}. Your reply is now on the guest list below.`
                  : "Thank you for letting us know. Your reply is now on the guest list below."}
              </p>
              <a className="btn" href="#guests">
                See the Guest List
              </a>
              <button className="btn" type="button" style={{ marginLeft: 10 }} onClick={() => setSent(null)}>
                Change My Reply
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate data-reveal="up">
              <div className="duo">
                <label htmlFor="fn">
                  Full name
                  <input id="fn" ref={nameRef} autoComplete="name" placeholder="e.g. Ama Mensah" value={form.name} onChange={set("name")} />
                </label>
                <label htmlFor="fe">
                  Email
                  <input id="fe" ref={emailRef} type="email" autoComplete="email" placeholder="name@example.com" value={form.email} onChange={set("email")} />
                </label>
              </div>
              <fieldset>
                <legend>Will you attend?</legend>
                <div className="chips">
                  {(
                    [
                      ["yes", "Joyfully accepts"],
                      ["no", "Regretfully declines"],
                    ] as const
                  ).map(([v, l]) => (
                    <label className="chip" key={v}>
                      <input type="radio" name="att" value={v} checked={form.att === v} onChange={set("att")} />
                      <span>{l}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {form.att === "yes" && (
                <div className="duo">
                  <label htmlFor="fg">
                    Party size
                    <select id="fg" value={form.party} onChange={set("party")}>
                      <option value="1">Just me</option>
                      <option value="2">2 people</option>
                      <option value="3">3 people</option>
                      <option value="4">4 people</option>
                    </select>
                  </label>
                  <label htmlFor="fm">
                    Main course
                    <select id="fm" value={form.main} onChange={set("main")}>
                      {mains.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
              <label htmlFor="fd">
                Dietary needs or allergies
                <input id="fd" placeholder="e.g. no nuts, vegan" value={form.diet} onChange={set("diet")} />
              </label>
              <label htmlFor="fs">
                A song for the dance floor
                <input id="fs" placeholder="Artist, title" value={form.song} onChange={set("song")} />
              </label>
              <label htmlFor="fx">
                A note for the couple
                <textarea id="fx" rows={3} value={form.note} onChange={set("note")} />
              </label>
              <p className="err" aria-live="polite">
                {error}
              </p>
              <div>
                <button className="btn fill" type="submit" style={{ margin: 0 }}>
                  Send Reply
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <Band id="guests" title="The Guest List" variant="olive" style={{ minHeight: "clamp(240px,30vw,340px)" }} />

      <section className="sec" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <p className="it center" data-reveal="up">
            What the couple sees. Replies from the form appear here at once.
          </p>
          <div className="stats" ref={statsRef}>
            {(
              [
                [stats.heads, "", "Guests coming"],
                [stats.yes.length, "", "Accepted"],
                [stats.no.length, "", "Declined"],
                [stats.pending.length, "", "Awaiting"],
                [replied, "%", "Replied"],
              ] as const
            ).map(([v, suf, l]) => (
              <div className="stat" key={l}>
                <b>
                  {Math.round(v * k)}
                  {suf}
                </b>
                <span>{l}</span>
              </div>
            ))}
          </div>
          <div className="prog">
            <i style={{ width: `${(stats.yes.length / stats.total) * 100}%`, background: "#5b7046" }} />
            <i style={{ width: `${(stats.no.length / stats.total) * 100}%`, background: "#b0432e" }} />
            <i style={{ width: `${(stats.pending.length / stats.total) * 100}%`, background: "#c9b27a" }} />
          </div>
          <div className="legend">
            <span>
              <i style={{ background: "#5b7046" }} />
              Attending
            </span>
            <span>
              <i style={{ background: "#b0432e" }} />
              Declined
            </span>
            <span>
              <i style={{ background: "#c9b27a" }} />
              Awaiting reply
            </span>
          </div>

          <div className="split">
            <div data-reveal="up">
              <h3>Mains Ordered</h3>
              <div className="bars">
                {stats.meals.map((m) => (
                  <div className="barrow" key={m.value}>
                    <span>{m.value}</span>
                    <div className="t">
                      <i style={{ width: `${(m.count / maxMeal) * 100}%` }} />
                    </div>
                    <b>{m.count}</b>
                  </div>
                ))}
                <p className="note">Per person, assuming a party shares one main.</p>
              </div>
            </div>
            <div data-reveal="up">
              <h3>Dietary Notes</h3>
              <ul style={{ paddingLeft: 20, margin: 0 }}>
                {stats.yes.filter((g) => g.d).length ? (
                  stats.yes
                    .filter((g) => g.d)
                    .map((g) => (
                      <li key={g.n}>
                        <b>{g.n}</b>: <span className="it">{g.d}</span>
                      </li>
                    ))
                ) : (
                  <li className="it">No dietary notes yet.</li>
                )}
              </ul>
            </div>
          </div>

          <div className="tools">
            <input type="search" placeholder="Search guests" aria-label="Search guests" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select aria-label="Filter by reply" value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}>
              <option value="all">All replies</option>
              <option value="yes">Attending</option>
              <option value="no">Declined</option>
              <option value="pending">Awaiting reply</option>
            </select>
            <button className="btn" type="button" onClick={() => setGuests(sampleGuests.map((g) => ({ ...g })))}>
              Reset Sample Data
            </button>
          </div>
          <div className="scroll">
            <table className="stack">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Reply</th>
                  <th>Party</th>
                  <th>Main</th>
                  <th>Dietary</th>
                </tr>
              </thead>
              <tbody>
                {rows.length ? (
                  rows.map((g) => (
                    <tr key={g.n}>
                      <td data-l="Guest">{g.n}</td>
                      <td data-l="Reply">
                        <span className={`pill ${g.s}`}>{LABEL[g.s]}</span>
                      </td>
                      <td data-l="Party" className={`n${g.s === "yes" ? "" : " e"}`}>
                        {g.s === "yes" ? g.g : "–"}
                      </td>
                      <td data-l="Main" className={g.m ? undefined : "e"}>
                        {g.m || "–"}
                      </td>
                      <td data-l="Dietary" className={g.d ? undefined : "e"}>
                        {g.d || "–"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="it">
                      No guests match.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 14 }}>
            Replies are saved only in the visitor&apos;s browser. See the README to collect them for real.
          </p>
        </div>
      </section>
    </>
  );
}
