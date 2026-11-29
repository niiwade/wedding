import { Band, EmbossedBand } from "@/components/Bands";
import CopyAddress from "@/components/CopyAddress";
import DateReveal from "@/components/DateReveal";
import GuestBook from "@/components/GuestBook";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import ScrollEffects from "@/components/ScrollEffects";
import StoryGallery from "@/components/StoryGallery";
import TopBar from "@/components/TopBar";
import {
  activities,
  ceremony,
  couple,
  dateText,
  dressCode,
  extraEvents,
  menu,
  reception,
  registry,
  schedule,
  travel,
  venue,
} from "@/lib/content";

function Sprig() {
  return (
    <svg className="orn" viewBox="0 0 56 72" aria-hidden="true" data-reveal="up">
      <g fill="none" stroke="#2f2b25" strokeWidth="2.2" strokeLinecap="round">
        <path d="M28 70 V20" />
        <path d="M28 50 q-14 -4 -18 -18 q14 2 18 14" />
        <path d="M28 50 q14 -4 18 -18 q-14 2 -18 14" />
        <path d="M28 34 q-11 -3 -13 -14 q11 2 13 11" />
        <path d="M28 34 q11 -3 13 -14 q-11 2 -13 11" />
      </g>
      <circle cx="28" cy="12" r="6" fill="#2f2b25" />
    </svg>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <p className="it">
      {lines.map((l, i) => (
        <span key={l}>
          {i > 0 && <br />}
          {l}
        </span>
      ))}
    </p>
  );
}

export default function Page() {
  return (
    <>
      <Intro />
      <TopBar />
      <ScrollEffects />

      <main id="top">
        <Hero />

        <section className="sec center" id="story">
          <div className="wrap">
            <Sprig />
            <p className="caps" data-reveal="up">
              Please join us in the celebration
              <br />
              of {couple.fullNames}
              <br />
              on {dateText.spoken}
            </p>
            <DateReveal />
            <StoryGallery />
          </div>
        </section>

        <section className="dark sec" id="ceremony">
          <div className="wrap cols">
            {[ceremony, reception].map((e) => (
              <div className="card" key={e.title} data-reveal="up">
                <h3>{e.title}</h3>
                <p className="caps">{e.place}</p>
                <Lines lines={e.lines} />
              </div>
            ))}
          </div>
        </section>

        <EmbossedBand id="details" title="Event Details" />

        <section className="sec">
          <div className="wrap">
            <div className="cols">
              {extraEvents.map((e) => (
                <div className="card" key={e.date} data-reveal="up">
                  <h3>{e.date}</h3>
                  <p className="caps">{e.name}</p>
                  <Lines lines={e.lines} />
                </div>
              ))}
            </div>
            <ol className="sched" aria-label="Order of the wedding day">
              {schedule.map((s) => (
                <li key={s.time} data-reveal="up">
                  <time>{s.time}</time>
                  <div>
                    <span className="caps" style={{ color: "var(--ink)" }}>
                      {s.title}
                    </span>
                    <br />
                    <span className="it">{s.note}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="center" style={{ marginTop: 56 }} data-reveal="up">
              <p className="caps">{dressCode.title}</p>
              <p className="it" style={{ maxWidth: "52ch", margin: "6px auto 0" }}>
                {dressCode.text}
              </p>
              <div className="sw">
                {dressCode.swatches.map((s) => (
                  <i key={s.name} style={{ background: s.color }} title={s.name} aria-label={s.name} role="img" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <Band id="travel" title="Travel Details" variant="brick" />

        <section className="sec">
          <div className="wrap cols">
            <div className="card" data-reveal="up">
              <h3>Get Here</h3>
              <p className="caps">Fly or Take the Train</p>
              <Lines lines={travel.getHere} />
              <a className="btn" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
                Open in Maps
              </a>
            </div>
            <div className="card" data-reveal="up">
              <h3>Lay Your Head</h3>
              <p className="caps">Stay With Us</p>
              {travel.hotels.map((h) => (
                <p className="it" style={{ marginTop: 6 }} key={h.name}>
                  {h.name}
                  <br />
                  <span style={{ whiteSpace: "nowrap" }}>
                    {h.distance} · {h.price} a night
                  </span>
                </p>
              ))}
              <p className="note" style={{ marginTop: 10 }}>
                {travel.hotelNote}
              </p>
              <CopyAddress />
            </div>
          </div>
        </section>

        <Band id="menu-sec" title="The Menu" variant="umber" />

        <section className="sec">
          <div className="wrap dlist">
            {menu.map((m) => (
              <div key={m.course} data-reveal="up">
                <h3>{m.course}</h3>
                <p className="caps">{m.dishes}</p>
              </div>
            ))}
            <p className="it" style={{ marginTop: 24 }} data-reveal="up">
              Choose your main when you reply. Every course can be made gluten-free.
            </p>
          </div>
        </section>

        <Band id="todo" title="Things to Do" variant="umber" />

        <section className="sec">
          <div className="wrap">
            <div className="dlist">
              {activities.map((a) => (
                <div key={a.title} data-reveal="up">
                  <h3>{a.title}</h3>
                  <p className="caps">{a.note}</p>
                </div>
              ))}
            </div>
            <div className="reg" id="registry">
              {registry.map((r) => (
                <div key={r.title} data-reveal="up">
                  <h3>{r.title}</h3>
                  <p className="it">{r.note}</p>
                  {r.url ? (
                    <a className="btn" href={r.url} target="_blank" rel="noopener noreferrer">
                      {r.cta}
                    </a>
                  ) : (
                    <span className="btn">{r.cta}</span>
                  )}
                </div>
              ))}
            </div>
            {registry.some((r) => !r.url) && (
              <p className="note center" style={{ marginTop: 14 }}>
                Registry cards without a link are samples. Add a url for each in lib/content.ts.
              </p>
            )}
          </div>
        </section>

        <GuestBook />
      </main>

      <footer className="paper">
        <div className="m">{couple.monogram}</div>
        <p className="caps" style={{ color: "#e3d6bc", marginTop: 10 }}>
          {couple.first} &amp; {couple.second} · {dateText.short} · {dateText.town}
        </p>
        <p className="it" style={{ color: "#d8ccb4" }}>
          {couple.email} · {couple.phone}
        </p>
      </footer>
    </>
  );
}
