import { Check, Moon } from "lucide-react";
import "./allaypay-art.css";

/*
 * AllayPay cover art: the B2B partner portal and the B2C marketing site, side by side.
 * Everything is sized in em off a container-query font size, so it scales cleanly
 * from the homepage card to the full case-study cover.
 * Sample content only. It is a portfolio reconstruction, not a production screenshot.
 */
const MODULES = ["Prevet", "Application", "Integration", "Support", "Reporting", "Residuals"];
const MERCHANTS = [
  ["Northside Retail", "Live", "live"],
  ["Brightway Goods", "In review", "review"],
  ["Peak Wellness", "Approved", "ok"],
] as const;

export default function AllayPayArt({ variant = "card" }: { variant?: "card" | "cover" }) {
  return (
    <div className={`ap-art ap-art-${variant}`} aria-hidden="true">
      <div className="ap-stage">
        <span className="ap-ring" />

        {/* B2B: partner portal */}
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
              {MERCHANTS.map(([name, label, tone]) => (
                <div key={name}>
                  <i />
                  <span>{name}</span>
                  <em className={tone}>{label}</em>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* B2C: marketing website */}
        <div className="ap-site">
          <div className="ap-site-bar">
            <i />
            <i />
            <i />
            <span>allaypay.com</span>
          </div>
          <div className="ap-site-body">
            <small>MERCHANT PROCESSING</small>
            <h4>
              Smart payments for <span>every business.</span>
            </h4>
            <div className="ap-site-cta">
              <b>Free quote</b>
              <b>Learn more</b>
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
        </div>

        <span className="ap-chip ap-chip-a">
          <span>
            <Check size={10} strokeWidth={3} />
          </span>
          Prevet approved
        </span>
        <span className="ap-chip ap-chip-b">
          <Moon size={10} /> Dark mode system
        </span>
        <span className="ap-chip ap-chip-c">B2B portal · B2C website</span>
      </div>
    </div>
  );
}
