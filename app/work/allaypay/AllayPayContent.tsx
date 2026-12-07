"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  ChartColumn,
  Code2,
  FileCheck2,
  FileText,
  Handshake,
  LifeBuoy,
  Plug,
  Plus,
  Search,
  Sheet,
  Wallet,
} from "lucide-react";
import Interface from "@/components/Interface";
import AllayPayArt from "@/components/AllayPayArt";

const LIFECYCLE = [
  { stage: "Qualify", items: [[Search, "Prevet", "Check whether a merchant is a good fit before a full application."]] },
  { stage: "Apply", items: [[FileCheck2, "Application", "Submit the merchant application and follow its status."]] },
  { stage: "Go live", items: [[Plug, "Integration", "Connect the merchant’s gateway and systems to start processing."]] },
  {
    stage: "Run",
    items: [
      [LifeBuoy, "Support", "Raise and follow tickets for a merchant."],
      [ChartColumn, "Reporting", "See processing activity across the portfolio."],
    ],
  },
  { stage: "Earn", items: [[Wallet, "Residuals", "Understand what each merchant earns the partner."]] },
] as const;

const DECISIONS = [
  [
    "Organise the portal around the merchant lifecycle",
    "Instead of mirroring internal tools, the navigation follows the path a merchant takes: prevet, application, integration, then support, reporting and residuals. A partner can tell where any merchant is, and what happens next.",
  ],
  [
    "Summary first, detail on demand",
    "Each section opens with the few numbers and statuses a partner checks most often. Full records, tables and history sit one step deeper, so dense financial data never greets the user all at once.",
  ],
  [
    "Treat dark mode as a complete system",
    "Surfaces, text, borders and status colours were adapted together, not inverted. Tables and status pills stay readable, and the hierarchy holds in both themes.",
  ],
  [
    "One visual language for two audiences",
    "The website speaks to business owners and the portal to partners, but both share colour, type and components. Moving from marketing to product feels like the same company.",
  ],
] as const;

const PROGRAMS = [
  ["Surcharging", "A small, clearly disclosed fee on credit cards only. Debit stays fee-free."],
  ["Dual pricing", "Show a cash price and a card price, and let the customer choose."],
  ["Cash discount", "Reward cash payments with a discount instead of raising prices."],
] as const;

const AUDIENCES = [
  [Building2, "Processing solutions", "Business owners comparing processors"],
  [FileText, "Industries we serve", "High-risk and hard-to-place businesses"],
  [Handshake, "Referral partners", "Agents who bring merchants to AllayPay"],
  [Code2, "Developer integrations", "Teams connecting their systems by API"],
] as const;

const SWATCHES = [
  ["#5D5FEF", "Portal indigo", "Primary actions, active states"],
  ["#1E1B4B", "Deep navy", "Headlines, dark surfaces"],
  ["#F7645A", "Coral", "Primary website CTA, highlights"],
  ["#0038FF", "Action blue", "Secondary CTA, links"],
] as const;

function money(n: number) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

function SavingsCalculator() {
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

export default function AllayPayContent() {
  return (
    <>
      {/* Hero */}
      <section className="ap-hero page-pad">
        <div className="ap-hero-top">
          <span className="eyebrow">B2B portal + B2C website · Fintech</span>
          <span className="ap-tag">Client project</span>
        </div>
        <h1>
          AllayPay<span>.</span>
        </h1>
        <p className="ap-tagline">
          One payments brand, two very different audiences: partners who manage merchant portfolios, and business
          owners deciding who should process their payments.
        </p>
        <div className="ap-meta">
          <div>
            <span>My role</span>
            <p>Senior UX/UI Designer</p>
          </div>
          <div>
            <span>Team</span>
            <p>Manager, developer, client team</p>
          </div>
          <div>
            <span>Scope</span>
            <p>Partner portal + marketing website</p>
          </div>
          <div>
            <span>Toolkit</span>
            <p>Figma · Design system · Prototyping</p>
          </div>
        </div>
        <div className="ap-links">
          <a href="https://allaypay.com/" target="_blank" rel="noreferrer">
            Visit allaypay.com <ArrowRight size={15} />
          </a>
          <a href="https://portal.allaypay.com/login" target="_blank" rel="noreferrer">
            Partner portal sign-in <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <div className="ap-cover page-pad">
        <div className="ap-cover-frame">
          <AllayPayArt variant="cover" />
        </div>
        <p className="ap-caption">Portfolio reconstruction with sample data. Not a production screenshot.</p>
      </div>

      {/* At a glance */}
      <section className="ap-section page-pad">
        <div className="ap-glance">
          <article>
            <span>The problem</span>
            <p>
              Partners tracked merchants across Salesforce and manual spreadsheets, and the payment offer was hard for
              business owners to understand.
            </p>
          </article>
          <article>
            <span>What I did</span>
            <p>
              End-to-end UX/UI for a partner portal built from scratch, a reusable design system with dark mode, and a
              responsive marketing website.
            </p>
          </article>
          <article>
            <span>The result</span>
            <p>
              One portal that follows the merchant lifecycle in six modules, and one visual language shared by product
              and website.
            </p>
          </article>
        </div>
      </section>

      {/* Two products */}
      <section className="ap-section page-pad">
        <div className="ap-head">
          <span className="eyebrow">01 / Two products, one brand</span>
          <h2>
            Different users.
            <br />
            <em>The same promise.</em>
          </h2>
        </div>
        <div className="ap-duo">
          <article className="ap-duo-b2b">
            <span className="ap-pill">B2B · Partner portal</span>
            <h3>For partners managing a portfolio of merchants.</h3>
            <dl>
              <div>
                <dt>Who</dt>
                <dd>Referral partners and agents who bring merchants to AllayPay.</dd>
              </div>
              <div>
                <dt>Their job</dt>
                <dd>Follow every merchant from first check to monthly residuals.</dd>
              </div>
              <div>
                <dt>Design focus</dt>
                <dd>Status at a glance, dense data that stays readable, a clear next step.</dd>
              </div>
            </dl>
          </article>
          <article className="ap-duo-b2c">
            <span className="ap-pill">B2C · Marketing website</span>
            <h3>For business owners choosing a payment processor.</h3>
            <dl>
              <div>
                <dt>Who</dt>
                <dd>Merchants, including businesses in high-risk industries.</dd>
              </div>
              <div>
                <dt>Their job</dt>
                <dd>Understand the offer, see what they could save, and ask for a quote.</dd>
              </div>
              <div>
                <dt>Design focus</dt>
                <dd>Trust, plain-language explanations, and a short path to “Free quote”.</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      {/* Before / after */}
      <section className="ap-section ap-dark page-pad">
        <div className="ap-head">
          <span className="eyebrow">02 / The starting point</span>
          <h2>
            From scattered tools
            <br />
            <em>to one source of truth.</em>
          </h2>
        </div>
        <div className="ap-ba">
          <div className="ap-before">
            <span className="ap-ba-label">Before</span>
            <div className="ap-tools">
              <span>
                <Sheet size={18} /> Spreadsheets
              </span>
              <span>
                <Building2 size={18} /> Salesforce
              </span>
              <span>
                <LifeBuoy size={18} /> Separate support threads
              </span>
            </div>
            <p>A merchant’s status depended on which file, tool or person you asked.</p>
          </div>
          <div className="ap-arrow" aria-hidden="true">
            <ArrowRight size={28} />
          </div>
          <div className="ap-after">
            <span className="ap-ba-label">After</span>
            <div className="ap-one">
              <i className="ap-logo-lg" />
              <strong>Partner portal</strong>
              <small>One merchant record · One status · One next step</small>
            </div>
            <p>Onboarding, support, reporting and residuals connected in a single place.</p>
          </div>
        </div>
      </section>

      {/* IA */}
      <section className="ap-section page-pad">
        <div className="ap-head">
          <span className="eyebrow">03 / Information architecture</span>
          <h2>
            The merchant lifecycle
            <br />
            <em>became the navigation.</em>
          </h2>
          <p>
            The portal’s six modules follow the order a partner works in, so the menu itself explains where a merchant
            stands.
          </p>
        </div>
        <ol className="ap-flow">
          {LIFECYCLE.map((step, i) => (
            <li key={step.stage}>
              <span className="ap-stage-no">
                {String(i + 1).padStart(2, "0")} · {step.stage}
              </span>
              {step.items.map(([Icon, name, text]) => (
                <div className="ap-module" key={name}>
                  <span>
                    <Icon size={19} />
                  </span>
                  <b>{name}</b>
                  <p>{text}</p>
                </div>
              ))}
            </li>
          ))}
        </ol>
      </section>

      {/* Decisions */}
      <section className="ap-section ap-tint page-pad">
        <div className="ap-head">
          <span className="eyebrow">04 / Key design decisions</span>
          <h2>
            Small decisions.
            <br />
            <em>A clearer whole.</em>
          </h2>
        </div>
        <div className="ap-decisions">
          {DECISIONS.map(([title, text], i) => (
            <article key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Portal explore */}
      <section className="ap-section page-pad">
        <div className="ap-head ap-head-row">
          <div>
            <span className="eyebrow">05 / The portal</span>
            <h2>
              Light, dark,
              <br />
              <em>equally clear.</em>
            </h2>
          </div>
          <p>Try the moon icon in the dashboard to switch themes.</p>
        </div>
        <div className="interactive-stage ap-stage-box" style={{ ["--case-color" as string]: "#e1ddff" }}>
          <Interface slug="allaypay" interactive />
        </div>
        <p className="ap-caption">Interactive reconstruction with sample data. Not a production screenshot.</p>
      </section>

      {/* Website */}
      <section className="ap-section ap-site-sec page-pad">
        <div className="ap-head">
          <span className="eyebrow">06 / The website</span>
          <h2>
            Making payments
            <br />
            <em>easy to choose.</em>
          </h2>
          <p>
            Payment processing is technical and full of fees. The website’s job was to make it feel simple, honest and
            worth a conversation.
          </p>
        </div>

        <div className="ap-web-grid">
          <article className="ap-web-card">
            <span className="ap-web-no">A</span>
            <h3>Route each visitor to their path</h3>
            <p>Four entry points near the top, one for each audience, instead of one long generic page.</p>
            <ul className="ap-audiences">
              {AUDIENCES.map(([Icon, name, who]) => (
                <li key={name}>
                  <Icon size={17} />
                  <div>
                    <b>{name}</b>
                    <small>{who}</small>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="ap-web-card ap-web-calc">
            <span className="ap-web-no">B</span>
            <h3>Show the money, not just the features</h3>
            <p>A savings calculator turns “competitive rates” into a number a business owner can react to.</p>
            <SavingsCalculator />
          </article>

          <article className="ap-web-card ap-web-wide">
            <span className="ap-web-no">C</span>
            <h3>Explain pricing programs in one sentence each</h3>
            <p>Three ways to reduce card fees, each with a plain-language summary and no jargon up front.</p>
            <div className="ap-programs">
              {PROGRAMS.map(([name, text]) => (
                <div key={name}>
                  <b>{name}</b>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* System */}
      <section className="ap-section page-pad">
        <div className="ap-head">
          <span className="eyebrow">07 / Shared design system</span>
          <h2>
            One language
            <br />
            <em>across product and site.</em>
          </h2>
        </div>
        <div className="ap-system">
          <div className="ap-swatches">
            {SWATCHES.map(([hex, name, use]) => (
              <div key={hex}>
                <i style={{ background: hex }} />
                <b>{name}</b>
                <small>
                  {hex} · {use}
                </small>
              </div>
            ))}
          </div>
          <div className="ap-type">
            <span>Typeface</span>
            <strong>Red Hat Display</strong>
            <p>Aa Bb Cc 0123456789 $48,920</p>
          </div>
          <div className="ap-components">
            <span>Shared components</span>
            <div>
              <b className="c-primary">Free quote</b>
              <b className="c-secondary">Learn more</b>
              <em className="c-live">Live</em>
              <em className="c-review">In review</em>
              <em className="c-ok">Approved</em>
            </div>
            <p>Buttons, status pills, data tables, form fields and cards, each with a light and a dark version.</p>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="ap-section ap-tint page-pad">
        <div className="ap-outcome">
          <div className="ap-head">
            <span className="eyebrow">08 / Outcome &amp; reflection</span>
            <h2>
              What shipped,
              <br />
              <em>and what I’d test next.</em>
            </h2>
          </div>
          <div className="ap-outcome-copy">
            <p className="ap-lead">
              The partner portal brought merchant work that lived in Salesforce and spreadsheets into one place,
              supported by a reusable component system and dark mode. The website carried the same visual language
              into a clear introduction to AllayPay for business owners.
            </p>
            <blockquote>
              The best enterprise interfaces reduce interpretation. A partner should know what a number means, what a
              status means and which action comes next.
            </blockquote>
            <h3>What I would evaluate next</h3>
            <ul>
              <li>
                <Plus size={15} /> Task completion for prevet and application flows with real partners.
              </li>
              <li>
                <Plus size={15} /> Table usability with realistic merchant volumes and long business names.
              </li>
              <li>
                <Plus size={15} /> Quote-form conversion on the website, by audience entry point.
              </li>
              <li>
                <Plus size={15} /> Accessibility checks across both themes.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
