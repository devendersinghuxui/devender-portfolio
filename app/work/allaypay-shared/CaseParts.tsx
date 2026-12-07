"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";

/* Shared building blocks for the two AllayPay case studies (website + partner portal). */

export function SectionHead({
  no,
  label,
  title,
  accent,
  intro,
}: {
  no: string;
  label: string;
  title: string;
  accent: string;
  intro?: ReactNode;
}) {
  return (
    <div className="ap-head">
      <span className="eyebrow">
        {no} / {label}
      </span>
      <h2>
        {title}
        <br />
        <em>{accent}</em>
      </h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

export function CaseHero({
  eyebrow,
  name,
  tagline,
  meta,
  links,
  cover,
  caption = "Portfolio reconstruction with sample data. Not a production screenshot.",
  sibling,
}: {
  eyebrow: string;
  name: string;
  tagline: string;
  meta: [string, string][];
  links: [string, string][];
  cover: ReactNode;
  caption?: string;
  sibling?: { href: string; label: string };
}) {
  return (
    <>
      <section className="ap-hero page-pad">
        <div className="ap-hero-top">
          <span className="eyebrow">{eyebrow}</span>
          {sibling && (
            <Link href={sibling.href} className="ap-tag">
              {sibling.label} <ArrowRight size={13} />
            </Link>
          )}
        </div>
        <h1>
          {name}
          <span>.</span>
        </h1>
        <p className="ap-tagline">{tagline}</p>
        <div className="ap-meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <p>{v}</p>
            </div>
          ))}
        </div>
        <div className="ap-links">
          {links.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label} <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </section>
      <div className="ap-cover page-pad">
        <div className="ap-cover-frame">{cover}</div>
        <p className="ap-caption">{caption}</p>
      </div>
    </>
  );
}

export function Glance({ items }: { items: [string, string][] }) {
  return (
    <section className="ap-section page-pad">
      <div className="ap-glance">
        {items.map(([k, v]) => (
          <article key={k}>
            <span>{k}</span>
            <p>{v}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export type Method = { title: string; text: string; learned: string[] };

export function Methods({ methods, note }: { methods: Method[]; note: string }) {
  return (
    <>
      <div className="ap-methods">
        {methods.map((m, i) => (
          <article key={m.title}>
            <span className="ap-method-no">{String(i + 1).padStart(2, "0")}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <ul>
              {m.learned.map((l) => (
                <li key={l}>
                  <Check size={14} /> {l}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="ap-note">
        <strong>A note on research.</strong> {note}
      </div>
    </>
  );
}

export function Insights({ items }: { items: [string, string, string][] }) {
  return (
    <div className="ap-insights">
      {items.map(([title, text, then], i) => (
        <article key={title}>
          <span>Insight {String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          <div className="ap-then">
            <ArrowRight size={15} /> {then}
          </div>
        </article>
      ))}
    </div>
  );
}

export type Persona = {
  name: string;
  role: string;
  initials: string;
  tone: string;
  quote: string;
  context: string;
  goals: string[];
  frustrations: string[];
  needs: string;
};

export function Personas({ personas }: { personas: Persona[] }) {
  return (
    <>
      <div className="ap-personas">
        {personas.map((p) => (
          <article key={p.name} style={{ ["--p-tone" as string]: p.tone }}>
            <div className="ap-p-top">
              <span className="ap-avatar">{p.initials}</span>
              <div>
                <b>{p.name}</b>
                <small>{p.role}</small>
              </div>
            </div>
            <blockquote>“{p.quote}”</blockquote>
            <p className="ap-p-context">{p.context}</p>
            <div className="ap-p-cols">
              <div>
                <span>Goals</span>
                <ul>
                  {p.goals.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span>Frustrations</span>
                <ul>
                  {p.frustrations.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="ap-p-needs">
              <span>Needs from us</span>
              <p>{p.needs}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="ap-caption">
        Proto-personas built from client meetings, client data and the audit. Names and quotes are illustrative; they
        have not yet been validated with users.
      </p>
    </>
  );
}

export function EmpathyMap({
  who,
  says,
  thinks,
  does,
  feels,
}: {
  who: string;
  says: string[];
  thinks: string[];
  does: string[];
  feels: string[];
}) {
  const quads: [string, string[]][] = [
    ["Says", says],
    ["Thinks", thinks],
    ["Does", does],
    ["Feels", feels],
  ];
  return (
    <div className="ap-empathy">
      {quads.map(([k, list]) => (
        <div key={k} className={`ap-q ap-q-${k.toLowerCase()}`}>
          <span>{k}</span>
          <ul>
            {list.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="ap-empathy-center">
        <b>{who}</b>
      </div>
    </div>
  );
}

export type JourneyStage = { stage: string; doing: string; mood: 1 | 2 | 3 | 4 | 5; pain: string; opportunity: string };

export function Journey({ stages }: { stages: JourneyStage[] }) {
  const h = 70;
  const pts = stages.map((s, i) => [((i + 0.5) / stages.length) * 100, h - (s.mood - 1) * 15 - 5] as const);
  return (
    <div className="ap-journey">
      <div className="ap-j-grid" style={{ ["--cols" as string]: stages.length }}>
        <span className="ap-j-label">Stage</span>
        {stages.map((s, i) => (
          <b key={s.stage} className="ap-j-stage">
            <em>{i + 1}</em> {s.stage}
          </b>
        ))}
        <span className="ap-j-label">Doing</span>
        {stages.map((s) => (
          <p key={s.stage}>{s.doing}</p>
        ))}
        <span className="ap-j-label">Feeling</span>
        <div className="ap-j-curve">
          <svg viewBox={`0 0 100 ${h}`} preserveAspectRatio="none">
            <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </svg>
          {pts.map(([x, y], i) => (
            <i key={i} style={{ left: `${x}%`, top: `calc(14px + (100% - 28px) * ${(y / h).toFixed(3)})` }} className={`m${stages[i].mood}`} />
          ))}
        </div>
        <span className="ap-j-label">Pain point</span>
        {stages.map((s) => (
          <p key={s.stage} className="ap-j-pain">
            {s.pain}
          </p>
        ))}
        <span className="ap-j-label">Opportunity</span>
        {stages.map((s) => (
          <p key={s.stage} className="ap-j-opp">
            {s.opportunity}
          </p>
        ))}
      </div>
    </div>
  );
}

export type CompCell = "yes" | "partial" | "no" | "na";

export function CompTable({
  columns,
  rows,
  sources,
}: {
  columns: string[];
  rows: [string, ...CompCell[]][];
  sources: [string, string][];
}) {
  const icon = (c: CompCell) =>
    c === "yes" ? (
      <span className="c-yes" aria-label="Yes">
        <Check size={14} strokeWidth={3} />
      </span>
    ) : c === "partial" ? (
      <span className="c-part" aria-label="Partly">
        <Minus size={14} strokeWidth={3} />
      </span>
    ) : c === "no" ? (
      <span className="c-no" aria-label="No">
        <Plus size={14} strokeWidth={3} style={{ transform: "rotate(45deg)" }} />
      </span>
    ) : (
      <span className="c-na" aria-label="Not stated publicly">
        ?
      </span>
    );
  return (
    <>
      <div className="ap-comp-wrap">
        <table className="ap-comp">
          <thead>
            <tr>
              <th scope="col">What we compared</th>
              {columns.map((c, i) => (
                <th scope="col" key={c} className={i === 0 ? "ours" : ""}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((c, i) => (
                  <td key={i} className={i === 0 ? "ours" : ""}>
                    {icon(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="ap-comp-legend">
        <span>
          <span className="c-yes">
            <Check size={11} strokeWidth={3} />
          </span>
          Offered
        </span>
        <span>
          <span className="c-part">
            <Minus size={11} strokeWidth={3} />
          </span>
          Partly
        </span>
        <span>
          <span className="c-no">
            <Plus size={11} strokeWidth={3} style={{ transform: "rotate(45deg)" }} />
          </span>
          Not offered
        </span>
        <span>
          <span className="c-na">?</span>
          Not stated publicly
        </span>
      </div>
      <p className="ap-caption">
        Based on each company’s public website, reviewed December 2026:{" "}
        {sources.map(([name, href], i) => (
          <span key={href}>
            <a href={href} target="_blank" rel="noreferrer">
              {name}
            </a>
            {i < sources.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
    </>
  );
}

export function Takeaways({ items }: { items: [string, string][] }) {
  return (
    <div className="ap-takeaways">
      {items.map(([t, d]) => (
        <article key={t}>
          <b>{t}</b>
          <p>{d}</p>
        </article>
      ))}
    </div>
  );
}

export function Hmw({ statement, questions }: { statement: ReactNode; questions: string[] }) {
  return (
    <div className="ap-hmw">
      <div className="ap-statement">
        <span>Problem statement</span>
        <p>{statement}</p>
      </div>
      <div className="ap-hmw-list">
        <span>How might we…</span>
        <ol>
          {questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Decisions({ items }: { items: [string, string, string][] }) {
  return (
    <div className="ap-decisions">
      {items.map(([title, text, tradeoff], i) => (
        <article key={title}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          <div className="ap-tradeoff">
            <b>Trade-off</b> {tradeoff}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Outcome({
  no,
  lead,
  quote,
  measures,
}: {
  no: string;
  lead: string;
  quote: string;
  measures: string[];
}) {
  return (
    <section className="ap-section ap-tint page-pad">
      <div className="ap-outcome">
        <SectionHead no={no} label="Outcome & reflection" title="What shipped," accent="and what I’d measure next." />
        <div className="ap-outcome-copy">
          <p className="ap-lead">{lead}</p>
          <blockquote>{quote}</blockquote>
          <h3>What I would measure next</h3>
          <ul>
            {measures.map((m) => (
              <li key={m}>
                <Plus size={15} /> {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function money(n: number) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function SavingsCalculator() {
  const [volume, setVolume] = useState(500000);
  const pct = ((volume - 50000) / (5000000 - 50000)) * 100;
  return (
    <div className="ap-calc-demo">
      <div className="ap-calc-top">
        <div>
          <span>Annual card volume</span>
          <strong>{money(volume)}</strong>
        </div>
        <div className="ap-calc-result">
          <span>Estimated yearly savings</span>
          <strong>{money(volume * 0.03)}</strong>
        </div>
      </div>
      <label className="sr-only" htmlFor="ap-volume">
        Annual card processing volume
      </label>
      <input
        id="ap-volume"
        type="range"
        min={50000}
        max={5000000}
        step={50000}
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        style={{ ["--fill" as string]: `${pct}%` }}
      />
      <p>Drag the slider. Like the live site, this estimate assumes 3% savings on current processing rates.</p>
    </div>
  );
}
