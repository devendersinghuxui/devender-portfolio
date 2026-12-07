import { Building2, Check, Code2, FileText, Handshake, Moon } from "lucide-react";
import "./allaypay-art.css";

/*
 * AllayPay cover art. focus="portal" shows the B2B partner portal, focus="website" the B2C marketing site.
 * Everything is sized in em off a container-query font size, so it scales from the homepage card
 * to the full case-study cover. Sample content only: a portfolio reconstruction, not a production screenshot.
 */
const MODULES = ["Prevet", "Application", "Integration", "Support", "Reporting", "Residuals"];
const MERCHANTS = [
  ["Northside Retail", "$1,240", "Live", "live"],
  ["Brightway Goods", "—", "In review", "review"],
  ["Peak Wellness", "$860", "Approved", "ok"],
  ["Harbor Supply Co.", "$2,115", "Live", "live"],
] as const;

function Portal() {
  return (
    <div className="ap-portal">
      <aside>
        <b>
          <i className="ap-logo" />
          Partner Portal
        </b>
        {MODULES.map((m, i) => (
          <span key={m} className={i === 5 ? "on" : ""}>
            <em />
            {m}
          </span>
        ))}
      </aside>
      <div className="ap-portal-main">
        <div className="ap-portal-head">
          <div>
            <small>RESIDUALS · THIS MONTH</small>
            <strong>$48,920</strong>
          </div>
          <span className="ap-up">+12.4%</span>
        </div>
        <svg className="ap-chart" viewBox="0 0 200 60" preserveAspectRatio="none">
          <defs>
            <linearGradient id="apFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5d5fef" stopOpacity=".35" />
              <stop offset="1" stopColor="#5d5fef" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 48 C20 44 30 30 50 34 S80 44 100 28 S140 16 160 20 S190 6 200 8 V60 H0Z" fill="url(#apFill)" />
          <path d="M0 48 C20 44 30 30 50 34 S80 44 100 28 S140 16 160 20 S190 6 200 8" fill="none" stroke="#5d5fef" strokeWidth="2.2" />
        </svg>
        <div className="ap-rows">
          {MERCHANTS.map(([name, amount, label, tone]) => (
            <div key={name}>
              <i />
              <span>{name}</span>
              <small>{amount}</small>
              <em className={tone}>{label}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Site({ full = false }: { full?: boolean }) {
  return (
    <div className="ap-site">
      <div className="ap-site-bar">
        <i />
        <i />
        <i />
        <span>allaypay.com</span>
      </div>
      <div className="ap-site-body">
        {full && (
          <nav className="ap-site-nav">
            <b>
              <i className="ap-logo" /> AllayPay
            </b>
            <span>Solutions</span>
            <span>Industries</span>
            <span>Partners</span>
            <span>Developers</span>
            <em>Free quote</em>
          </nav>
        )}
        <div className="ap-site-hero">
          <div>
            <small>MERCHANT PROCESSING</small>
            <h4>
              Smart payments for <span>every business.</span>
            </h4>
            <div className="ap-site-cta">
              <b>Free quote</b>
              <b>Learn more</b>
            </div>
          </div>
          <div className="ap-calc">
            <div>
              <small>Your annual savings</small>
              <strong>$15,000</strong>
            </div>
            <div className="ap-slider">
              <span />
            </div>
          </div>
        </div>
        {full && (
          <div className="ap-site-paths">
            {(
              [
                [Building2, "Processing"],
                [FileText, "Industries"],
                [Handshake, "Partners"],
                [Code2, "Developers"],
              ] as const
            ).map(([Icon, label]) => (
              <span key={label}>
                <Icon size={11} />
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AllayPayArt({
  focus = "both",
  variant = "card",
}: {
  focus?: "both" | "portal" | "website";
  variant?: "card" | "cover";
}) {
  return (
    <div className={`ap-art ap-art-${variant} ap-focus-${focus}`} aria-hidden="true">
      <div className="ap-stage">
        <span className="ap-ring" />

        {focus !== "website" && <Portal />}
        {focus !== "portal" && <Site full={focus === "website"} />}

        {focus === "portal" && (
          <div className="ap-app-card">
            <small>APPLICATION</small>
            <b>Brightway Goods</b>
            <div className="ap-steps">
              <i className="done" />
              <i className="done" />
              <i className="now" />
              <i />
            </div>
            <span>Underwriting · step 3 of 4</span>
          </div>
        )}

        {focus !== "website" && (
          <span className="ap-chip ap-chip-a">
            <span>
              <Check size={10} strokeWidth={3} />
            </span>
            Prevet approved
          </span>
        )}
        {focus !== "website" && (
          <span className="ap-chip ap-chip-b">
            <Moon size={10} /> Dark mode system
          </span>
        )}
        {focus === "website" && (
          <span className="ap-chip ap-chip-w1">
            <span>
              <Check size={10} strokeWidth={3} />
            </span>
            Quote requested
          </span>
        )}
        {focus === "website" && <span className="ap-chip ap-chip-w2">Surcharging · Dual pricing · Cash discount</span>}
        <span className="ap-chip ap-chip-c">
          {focus === "portal" ? "B2B · Partner portal" : focus === "website" ? "B2C · Marketing website" : "B2B portal · B2C website"}
        </span>
      </div>
    </div>
  );
}
