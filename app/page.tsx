"use client";

import Link from "next/link";
import { useState } from "react";
import { Grid2x2, Layers, List, PenTool, Plus, Search, Sparkles } from "lucide-react";
import { ContactButton, Footer, Header, MotionLayer, RevealHeading } from "@/components/SiteChrome";
import Interface, { type InterfaceSlug } from "@/components/Interface";
import SocialLinks from "@/components/SocialLinks";
import Magnetic from "@/components/Magnetic";

type Project = {
  slug: InterfaceSlug;
  name: string;
  category: string;
  color: string;
  short: string;
};

const PROJECTS: Project[] = [
  {
    slug: "allaypay",
    name: "AllayPay Portal",
    category: "B2B · Partner portal · Fintech",
    color: "#e1ddff",
    short: "A partner portal where agents follow every merchant from prevet to monthly residuals.",
  },
  {
    slug: "allaypay-website",
    name: "AllayPay Website",
    category: "B2C · Marketing website · Fintech",
    color: "#ffe1dd",
    short: "A website redesign that helps business owners find their path, see what they could save and ask for a quote.",
  },
  {
    slug: "foodieland",
    name: "Foodieland",
    category: "Front-end development · Events website · Next.js",
    color: "#ffd23f",
    short: "Rebuilding a food festival’s website from WordPress to Next.js, so new events are a data update, not a new page.",
  },
  {
    slug: "golfvx",
    name: "Golf VX",
    category: "Product website · Sports technology",
    color: "#dfeacf",
    short: "A software-page redesign that makes play, practice and competition easier to understand.",
  },
  {
    slug: "opd-saathi",
    name: "OPD Saathi",
    category: "Healthcare · Service design",
    color: "#d9eee7",
    short: "A patient app and hospital-desk concept for navigating government hospital OPD visits.",
  },
];

const FILTERS = ["All work", "Product UX", "Web experiences", "Development"] as const;
type Filter = (typeof FILTERS)[number];

const PHILOSOPHY =
  "Good design helps people move forward. I connect user needs with business goals, making complex workflows feel clear, considered and easy to use.";

function cardLabel(slug: InterfaceSlug) {
  if (slug === "opd-saathi") return "SERVICE DESIGN CONCEPT";
  if (slug === "foodieland") return "FRONT-END DEVELOPMENT";
  return "CASE STUDY";
}

// Work cards that show a design image instead of the coded preview
const CARD_IMAGES: Partial<Record<string, string>> = {
  allaypay: "/work/cards/allaypay-portal.webp",
  "allaypay-website": "/work/cards/allaypay-website.webp",
  foodieland: "/work/cards/foodieland.webp",
};

export default function Home() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<Filter>("All work");

  const visible = PROJECTS.filter(
    (p) =>
      filter === "All work" ||
      (filter === "Product UX" && ["allaypay", "opd-saathi"].includes(p.slug)) ||
      (filter === "Web experiences" && ["allaypay-website", "foodieland", "golfvx"].includes(p.slug)) ||
      (filter === "Development" && ["foodieland"].includes(p.slug)),
  );

  return (
    <div id="top">
      <Header />
      <MotionLayer />
      <main id="main">
        {/* Hero */}
        <section className="hero page-pad">
          <div className="hero-meta">
            <span>
              <span className="mini-cross" aria-hidden="true">
                <Plus size={23} />
              </span>{" "}
              DEVENDER SINGH · SENIOR UX/UI DESIGNER
            </span>
            <span>BASED IN INDIA</span>
          </div>
          <div className="hero-composition">
            <div className="hero-copy">
              <h1 aria-label="Thoughtful UX. Clearer products.">
                <span className="line-mask" aria-hidden="true">
                  <span>Thoughtful UX.</span>
                </span>
                <span className="line-mask accent-line" aria-hidden="true">
                  <span>Clearer</span>
                </span>
                <span className="line-mask accent-line" aria-hidden="true">
                  <span>
                    products<span className="hero-period">.</span>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                I design digital experiences around the people who use them—bringing clarity to complex SaaS, B2B
                and fintech products.
              </p>
              <div className="hero-actions">
                <Magnetic>
                  <a className="motion-cta" href="#work">
                    <span>Explore my work</span>
                    <Plus size={18} />
                  </a>
                </Magnetic>
                <ContactButton className="quiet-cta" magnetic>
                  Let’s talk
                </ContactButton>
              </div>
              <SocialLinks className="hero-socials" />
              <div className="hero-stats">
                <div>
                  <strong>
                    7<span> years</span>
                  </strong>
                  <span>Designing digital experiences</span>
                </div>
                <div>
                  <strong>
                    10<span>+ projects</span>
                  </strong>
                  <span>Shaped from idea to delivery</span>
                </div>
              </div>
            </div>
            <div className="hero-art hero-art-portrait">
              <div className="hero-orbit" aria-hidden="true" />
              <span className="art-cross" aria-hidden="true">
                <Plus strokeWidth={1} size={62} />
              </span>
              <figure className="hero-portrait">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/devender-portrait.webp"
                  alt="Devender Singh, Senior UX/UI Designer"
                  width={800}
                  height={910}
                  fetchPriority="high"
                />
                <figcaption className="hero-available">
                  <i aria-hidden="true" />
                  Open to UX/UI roles
                </figcaption>
              </figure>
              <div className="floating-note note-research">
                <span>
                  <Search size={19} />
                </span>
                <div>
                  <b>Start with people.</b>
                  <small>Research → clarity</small>
                </div>
              </div>
              <div className="floating-note note-system">
                <span>
                  <Layers size={19} />
                </span>
                <div>
                  <b>Think in systems.</b>
                  <small>Consistent by design</small>
                </div>
              </div>
              <div className="art-caption">
                <Sparkles size={15} />
                <span>Clear flows. Thoughtful details.</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>
              USER NEEDS <i /> BUSINESS GOALS <i /> BETTER EXPERIENCES
            </span>
            <a href="#work" className="scroll-hint">
              SCROLL TO EXPLORE{" "}
              <span aria-hidden="true">
                <i />
              </span>
            </a>
          </div>
        </section>

        {/* Top marquee */}
        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1, 2, 3].map((i) => (
              <span key={i}>
                USER EXPERIENCE <Plus /> INTERFACE DESIGN <Plus /> PRODUCT THINKING <Plus />
              </span>
            ))}
          </div>
        </div>

        {/* Selected work */}
        <section id="work" className="work-section page-pad">
          <div className="section-heading">
            <div>
              <span className="eyebrow reveal">SELECTED WORK</span>
              <RevealHeading>Different challenges. Shared clarity.</RevealHeading>
            </div>
            <p className="reveal">
              The thinking, decisions and details
              <br />
              behind the experiences I’ve worked on.
            </p>
          </div>
          <div className="work-controls">
            <div className="filters" role="group" aria-label="Project focus">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  className={filter === f ? "active" : ""}
                  onClick={() => setFilter(f)}
                >
                  {f}
                  {f === "All work" && <small>{PROJECTS.length}</small>}
                </button>
              ))}
            </div>
            <div className="view-toggle" role="group" aria-label="Project layout">
              <button
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
              >
                <Grid2x2 size={18} />
              </button>
              <button
                aria-label="List view"
                aria-pressed={view === "list"}
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
              >
                <List size={20} />
              </button>
            </div>
          </div>
          <p className="sr-only" role="status">
            Showing {visible.length} projects in {view} view.
          </p>
          <div className={`project-collection ${view}`} key={`${view}-${filter}`}>
            {visible.map((p, i) => (
              <Link
                key={p.slug}
                className="project-card reveal"
                style={{ ["--stagger" as string]: `${(i % 2) * 90}ms` }}
                href={`/work/${p.slug}`}
                data-cursor="VIEW"
              >
                {CARD_IMAGES[p.slug] ? (
                  <div className="project-visual has-image" style={{ ["--project-color" as string]: p.color }}>
                    <img
                      src={CARD_IMAGES[p.slug]}
                      alt={`${p.name} design preview`}
                      width={1600}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <div className="project-visual" style={{ ["--project-color" as string]: p.color }}>
                    <Interface slug={p.slug} />
                    <span className="card-label">{cardLabel(p.slug)}</span>
                    <span className="card-open">
                      <Plus size={23} />
                    </span>
                  </div>
                )}
                <div className="project-info">
                  <span className="project-category">{p.category}</span>
                  <div className="project-title-row">
                    <h3>{p.name}</h3>
                    <span className="study-link">
                      Explore project <Plus size={15} />
                    </span>
                  </div>
                  <p>{p.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Scroll story */}
        <section className="scroll-story">
          <div className="story-inner page-pad">
            <span className="eyebrow">MY DESIGN PHILOSOPHY</span>
            <p>
              {PHILOSOPHY.split(" ").map((word, i) => (
                <span className="scroll-word" key={i}>
                  {word}{" "}
                </span>
              ))}
            </p>
            <div className="reading-track">
              <span />
            </div>
            <span className="story-foot">CLARITY IS A DESIGN DECISION.</span>
          </div>
        </section>

        {/* About */}
        <section id="about" className="about-section page-pad">
          <div className="about-intro">
            <span className="eyebrow reveal">A LITTLE ABOUT ME</span>
            <RevealHeading>Curious about people. Thoughtful about design.</RevealHeading>
            <p className="reveal">
              I’m Devender, a UX/UI designer with 7 years of experience working on digital experiences. My focus is
              on SaaS, B2B and fintech products, where a thoughtful interface can make complex work easier.
            </p>
            <p className="reveal">
              I connect user needs with business goals through clear navigation, useful interactions and consistent
              visual design. I use Figma and explore AI tools to support research, develop ideas and create
              prototypes.
            </p>
            <ContactButton>Let’s connect</ContactButton>
            <div className="tool-chips" aria-label="Design toolkit">
              <span>Figma</span>
              <span>FigJam</span>
              <span>Framer</span>
              <span>AI-assisted exploration</span>
            </div>
          </div>
          <div className="capabilities">
            {(
              [
                [Search, "Understand the real problem.", "Research planning, journey mapping, information architecture and user flows."],
                [PenTool, "Make every detail useful.", "Interface design, UX writing, responsive layouts, interaction design and prototyping."],
                [Layers, "Create a consistent system.", "Reusable components, design tokens, accessibility and collaborative design reviews."],
              ] as const
            ).map(([Icon, title, text]) => (
              <article className="reveal" key={title}>
                <span className="cap-icon">
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="process-section page-pad">
          <div className="section-heading">
            <div>
              <span className="eyebrow reveal">MY APPROACH</span>
              <RevealHeading>Ask better questions. Design better answers.</RevealHeading>
            </div>
            <p className="reveal">
              A flexible process, shaped around
              <br />
              the problem and the people.
            </p>
          </div>
          <div className="process-steps">
            {(
              [
                [Search, "Understand", "Explore the people, their goals and what gets in the way."],
                [Layers, "Structure", "Map journeys and flows before committing to a screen."],
                [PenTool, "Design", "Give ideas shape through clear UI, helpful copy and prototypes."],
                [Sparkles, "Validate", "Gather feedback, test key tasks and refine the details."],
              ] as const
            ).map(([Icon, title, text], i) => (
              <article className="reveal" style={{ ["--stagger" as string]: `${i * 65}ms` }} key={title}>
                <span className="process-symbol" aria-hidden="true">
                  <Icon size={35} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom marquee */}
        <div className="marquee bottom-rail" aria-hidden="true">
          <div>
            {[0, 1, 2, 3].map((i) => (
              <span key={i}>
                THINK WITH EMPATHY <Plus /> DESIGN WITH INTENT <Plus />
              </span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
