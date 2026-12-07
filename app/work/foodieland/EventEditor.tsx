"use client";

import { useState } from "react";

/* Interactive demo: edit the event data and the same <EventHero /> component re-renders. No markup or CSS changes. */
const PRESETS = [
  { headline: "See you in 2027", city: "Phoenix, AZ", venue: "Arizona State Fairgrounds", dates: "March 19–21, 2027" },
  { headline: "Next stop: Texas", city: "Houston, TX", venue: "Sample Event Grounds", dates: "June 6–8, 2027" },
  { headline: "Back this fall", city: "San Diego, CA", venue: "Sample Waterfront Park", dates: "Sept 18–20, 2027" },
];

type Ev = (typeof PRESETS)[number];
const FIELDS: [keyof Ev, string][] = [
  ["headline", "Headline"],
  ["city", "City"],
  ["venue", "Venue"],
  ["dates", "Dates"],
];

export default function EventEditor() {
  const [ev, setEv] = useState<Ev>(PRESETS[0]);

  return (
    <div className="fl-editor">
      <div className="fl-editor-left">
        <div className="fl-presets" role="group" aria-label="Load a sample event">
          {PRESETS.map((p, i) => (
            <button key={p.city} onClick={() => setEv(p)} aria-pressed={FIELDS.every(([k]) => ev[k] === p[k])}>
              {i === 0 ? "Phoenix (live)" : `Sample ${i}`}
            </button>
          ))}
        </div>
        <div className="fl-fields">
          {FIELDS.map(([key, label]) => (
            <label key={key}>
              <span>{label}</span>
              <input value={ev[key]} maxLength={40} onChange={(e) => setEv({ ...ev, [key]: e.target.value })} />
            </label>
          ))}
        </div>
        <pre className="fl-snippet" aria-label="Event data as code">
          <span className="k">export const</span> nextEvent = {"{\n"}
          {FIELDS.map(([key]) => (
            <span key={key}>
              {"  "}
              {key}: <span className="s">&quot;{ev[key]}&quot;</span>,{"\n"}
            </span>
          ))}
          {"};"}
        </pre>
      </div>
      <div className="fl-editor-right">
        <span className="fl-render-label">Renders &lt;EventHero /&gt;</span>
        <div className="fl-preview" aria-live="polite">
          <div className="fl-preview-nav">
            <b>
              FOODIE<span>LAND</span>
            </b>
            <em>Get tickets</em>
          </div>
          <div className="fl-preview-hero">
            <strong>{ev.headline || " "}</strong>
            <small>{ev.city}</small>
            <small>{ev.venue}</small>
            <small>{ev.dates}</small>
          </div>
        </div>
        <p className="fl-editor-note">Type in any field. The layout, styles and component stay the same; only the data changes.</p>
      </div>
    </div>
  );
}
