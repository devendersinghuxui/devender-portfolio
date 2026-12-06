"use client";

import { Fragment, useState } from "react";
import {
  Activity,
  ChartColumn,
  Check,
  CirclePlay,
  Clock,
  CreditCard,
  Heart,
  LayoutDashboard,
  Leaf,
  Moon,
  Plus,
  ScanLine,
  Sun,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { ProjectSlug } from "@/lib/projects";

export type InterfaceSlug = ProjectSlug;

const RECIPES = [
  { title: "Fresh greens & avocado salad", type: "Vegetarian", time: "15 min", color: "#daf0dc" },
  { title: "The everyday kitchen collection", type: "Quick meals", time: "20 min", color: "#fff0da" },
  { title: "Seasonal bowls, made simple", type: "Vegetarian", time: "25 min", color: "#e5eff0" },
];

const BAR_HEIGHTS = [40, 55, 46, 68, 58, 83, 75, 62, 91, 80, 100, 87];

const GOLF_MODES = {
  Play: ["Your next round starts here.", "Explore virtual courses and enjoy a round with friends.", CirclePlay],
  Practice: ["Find your next breakthrough.", "Focus on your long game, short game and putting.", Target],
  Competition: ["Bring your competitive side.", "Explore tournaments and challenges on the simulator.", Trophy],
} as const;
type GolfMode = keyof typeof GOLF_MODES;

const OPD_STEPS = [
  ["Your visit, made simpler.", "Plan your government hospital OPD visit.", "Choose your visit"],
  ["Visit details", "General Medicine · Sample hospital", "Confirm sample token"],
  ["You’re ready to arrive.", "Show your check-in code at the registration desk.", "Check in at desk"],
  ["You’re in the queue.", "Your parchi is ready. Please wait near Room 12.", "See next step"],
  ["Your next stop", "After consultation, follow your paper parchi for the lab or pharmacy.", "Restart walkthrough"],
];

/* Product mockups. Static on cards and covers; interactive (themes, filters, modes, walkthrough) in case studies. */
export default function Interface({ slug, interactive = false }: { slug: InterfaceSlug; interactive?: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [category, setCategory] = useState("All recipes");
  const [mode, setMode] = useState<GolfMode>("Play");
  const [step, setStep] = useState(0);

  let screen: React.ReactNode;

  if (slug === "allaypay") {
    screen = (
      <div className={`portal-screen ${theme}`}>
        <aside className="portal-sidebar">
          <strong>
            <span className="pay-mark">a</span>allaypay
          </strong>
          <small>WORKSPACE</small>
          {(
            [
              [LayoutDashboard, "Overview"],
              [CreditCard, "Payments"],
              [Users, "Partners"],
              [ChartColumn, "Reports"],
            ] as const
          ).map(([Icon, label], i) => (
            <div className={i === 0 ? "active" : ""} key={label}>
              <Icon size={13} />
              <span>{label}</span>
            </div>
          ))}
          <div className="portal-bottom">
            DS <span>Devender Singh</span>
          </div>
        </aside>
        <div className="portal-body">
          <div className="portal-top">
            <span>Business overview</span>
            <span>AC</span>
          </div>
          <div className="portal-welcome">
            <div>
              <small>YOUR BUSINESS, AT A GLANCE</small>
              <h3>Good morning, Alex.</h3>
            </div>
            {interactive ? (
              <button
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
              </button>
            ) : (
              <span className="tiny-avatar">A</span>
            )}
          </div>
          <div className="portal-metrics">
            <div>
              <small>Total processed</small>
              <b>
                $248,650<em>.00</em>
              </b>
              <span>+12.8% this month</span>
            </div>
            <div>
              <small>Active partners</small>
              <b>128</b>
              <span>8 new partners</span>
            </div>
            <div>
              <small>Transactions</small>
              <b>3,842</b>
              <span>This month</span>
            </div>
          </div>
          <div className="portal-chart">
            <div>
              <strong>Payment activity</strong>
              <small>Last 7 days</small>
            </div>
            <div className="bars">
              {BAR_HEIGHTS.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="chart-axis">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </div>
          <div className="portal-transactions">
            <strong>Recent transactions</strong>
            {[
              ["Greenline Co.", "$2,480.00"],
              ["Atlas Studio", "$1,250.00"],
            ].map(([name, amount]) => (
              <div key={name}>
                <span>{name}</span>
                <span>{amount}</span>
                <span className="paid">Completed</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  } else if (slug === "foodieland") {
    screen = (
      <div className="food-screen">
        <div className="food-nav">
          <b>
            Foodieland<span>.</span>
          </b>
          <span>Recipes &amp; everyday inspiration</span>
          <Heart size={16} />
        </div>
        <div className="food-hero">
          <div>
            <span className="food-pill">Fresh from the kitchen</span>
            <h3>
              A little inspiration.
              <br />A delicious day.
            </h3>
            <p>Simple recipes for the way you cook.</p>
            <span className="food-meta">
              <Clock size={13} />
              15 minutes <Leaf size={13} />
              Vegetarian
            </span>
          </div>
          <div className="food-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/food-salad.png" alt="Fresh avocado and tomato salad" />
          </div>
        </div>
        <div className="food-filters">
          {["All recipes", "Vegetarian", "Quick meals"].map((c) =>
            interactive ? (
              <button
                key={c}
                aria-pressed={category === c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ) : (
              <span key={c} className={category === c ? "active" : ""}>
                {c}
              </span>
            ),
          )}
        </div>
        <div className="recipe-row">
          {RECIPES.filter((r) => category === "All recipes" || r.type === category).map((r) => (
            <div key={r.title}>
              <div className="recipe-picture" style={{ background: r.color }}>
                <Leaf size={24} />
              </div>
              <b>{r.title}</b>
              <span>
                <Clock size={11} />
                {r.time} · {r.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  } else if (slug === "golfvx") {
    const [heading, text, ModeIcon] = GOLF_MODES[mode];
    screen = (
      <div className="golf-screen">
        <div className="golf-nav">
          <b>
            GOLF<span>VX</span>
          </b>
          <span>THE SOFTWARE EXPERIENCE</span>
          <span>QUANTUM</span>
        </div>
        <div className="golf-main">
          <span className="golf-kicker">YOUR GAME. REIMAGINED.</span>
          <h3>{heading}</h3>
          <p>{text}</p>
          <div className="golf-controls">
            {(Object.keys(GOLF_MODES) as GolfMode[]).map((m) =>
              interactive ? (
                <button
                  key={m}
                  className={mode === m ? "active" : ""}
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  {m}
                </button>
              ) : (
                <span key={m} className={mode === m ? "active" : ""}>
                  {m}
                </span>
              ),
            )}
          </div>
          <div className="golf-feature">
            <div className="golf-cross">
              <Plus size={56} strokeWidth={1} />
            </div>
            <div>
              <small>CONNECTED BY DESIGN</small>
              <b>
                {mode === "Play"
                  ? "Every round. Your way."
                  : mode === "Practice"
                    ? "Progress, one shot at a time."
                    : "A challenge worth taking."}
              </b>
            </div>
            <span className="golf-mode-icon">
              <ModeIcon size={34} />
            </span>
          </div>
        </div>
        <div className="golf-foot">
          <span>PLAY</span>
          <span>PRACTICE</span>
          <span>COMPETE</span>
        </div>
      </div>
    );
  } else {
    const [heading, text, cta] = OPD_STEPS[step];
    screen = (
      <div className="opd-composition">
        <div className="opd-brand">
          <Activity size={36} />
          <b>
            OPD
            <br />
            Saathi<span>.</span>
          </b>
          <p>
            A little less waiting.
            <br />A little more certainty.
          </p>
          <span>PATIENT JOURNEY CONCEPT</span>
        </div>
        <div className="phone">
          <div className="phone-top">
            <span>9:41</span>
            <span>•••</span>
          </div>
          <div className="phone-brand">
            <Activity size={18} />
            <b>OPD Saathi</b>
          </div>
          <span className="phone-sub">{step === 0 ? "NAMASTE, ANITA" : `STEP ${step} OF 4`}</span>
          <h3>{heading}</h3>
          <p>{text}</p>
          <div className="token-card">
            {step === 2 ? (
              <ScanLine size={60} strokeWidth={1.4} />
            ) : step === 4 ? (
              <Check size={40} />
            ) : (
              <Fragment>
                <span>{step === 0 ? "YOUR VISIT" : step === 1 ? "DEPARTMENT" : "YOUR TOKEN"}</span>
                <b>{step < 2 ? "General Medicine" : "A–024"}</b>
                <small>{step < 2 ? "Sample hospital · OPD" : "Estimated wait · 25–35 min"}</small>
              </Fragment>
            )}
          </div>
          <div className="phone-status">
            <span />
            <div>
              <b>{step < 3 ? "Prepare for your visit" : "Registration complete"}</b>
              <small>{step < 3 ? "A desk is available to help you." : "Keep your paper parchi with you."}</small>
            </div>
          </div>
          {interactive ? (
            <button className="phone-cta" onClick={() => setStep((step + 1) % 5)}>
              {cta}
            </button>
          ) : (
            <span className="phone-cta">View my visit</span>
          )}
          <div className="phone-bottom">
            <span>Home</span>
            <span>My visit</span>
            <span>Help</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`interface-wrap interface-${slug} ${interactive ? "is-interactive" : ""}`}
      {...(interactive ? {} : { "aria-hidden": true })}
    >
      {screen}
    </div>
  );
}
