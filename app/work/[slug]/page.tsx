import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, Plus } from "lucide-react";
import { Footer, Header, MotionLayer } from "@/components/SiteChrome";
import Interface from "@/components/Interface";
import { PROJECTS, getNextProject, getProject } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

// OPD Saathi and AllayPay have their own full case study pages under app/work/.
export function generateStaticParams() {
  return PROJECTS.filter((p) => !["opd-saathi", "allaypay", "allaypay-website", "foodieland"].includes(p.slug)).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study | Devender Singh`,
    description: project.short,
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);

  return (
    <div id="top">
      <Header />
      <MotionLayer />
      <main id="main">
        <section className="case-hero page-pad reveal">
          <Link href="/#work" className="case-back">
            Selected work <Plus size={15} />
          </Link>
          <div className="case-top">
            <span className="eyebrow">{project.category.toUpperCase()}</span>
            <span className="case-status">{project.status}</span>
          </div>
          <h1>
            {project.name}
            <span>.</span>
          </h1>
          <p className="case-tagline">{project.title}</p>
          <div className="case-meta">
            <div>
              <span>MY ROLE</span>
              <p>{project.role}</p>
            </div>
            <div>
              <span>TOOLKIT</span>
              <p>{project.tools}</p>
            </div>
            <div>
              <span>SCOPE</span>
              <p>{project.scope}</p>
            </div>
          </div>
        </section>

        <div className="case-cover page-pad reveal">
          <div className="case-visual" style={{ ["--case-color" as string]: project.color }}>
            <Interface slug={project.slug} />
            <span className="cover-caption">INTERFACE RECONSTRUCTION · ILLUSTRATIVE CONTENT</span>
          </div>
        </div>

        <nav className="case-nav page-pad" aria-label="Case study sections">
          <a href="#overview">Overview</a>
          <a href="#challenge">Challenge</a>
          <a href="#decisions">Design decisions</a>
          <a href="#explore">Explore interface</a>
          <a href="#outcome">Outcome</a>
        </nav>

        <section id="overview" className="case-section page-pad">
          <div className="case-section-label reveal">
            <span className="eyebrow">THE CONTEXT</span>
            <h2>
              The context.
              <br /> <span>My contribution.</span>
            </h2>
          </div>
          <div className="case-copy reveal">
            <p className="case-lead">{project.overview}</p>
            <h3>What I owned</h3>
            <p>{project.ownership}</p>
          </div>
        </section>

        <section id="challenge" className="challenge-section page-pad">
          <div>
            <span className="eyebrow">THE CHALLENGE</span>
            <h2>{project.challengeTitle}</h2>
          </div>
          <div className="challenge-columns">
            <article>
              <span>THE PROBLEM</span>
              <p>{project.problem}</p>
            </article>
            <article>
              <span>THE CONSTRAINT</span>
              <p>{project.constraint}</p>
            </article>
          </div>
        </section>

        <section id="decisions" className="case-section decisions-section page-pad">
          <div className="case-section-label reveal">
            <span className="eyebrow">DESIGN DECISIONS</span>
            <h2>
              Small decisions.
              <br /> <span>A clearer whole.</span>
            </h2>
          </div>
          <div className="decision-list">
            {project.decisions.map(([title, text]) => (
              <article className="reveal" key={title}>
                <span aria-hidden="true">
                  <Plus size={17} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="explore" className="explore-section page-pad">
          <div className="section-heading">
            <div>
              <span className="eyebrow">TRY THE EXPERIENCE</span>
              <h2>
                Explore the details.
                <br /> <span>Try the interactions.</span>
              </h2>
            </div>
            <p>{project.exploreHint}</p>
          </div>
          <div className="interactive-stage" style={{ ["--case-color" as string]: project.color }}>
            <Interface slug={project.slug} interactive />
          </div>
          <p className="exploration-caption">{project.exploreCaption}</p>
          <div className="frontend-note">
            <span>
              <Plus size={24} />
            </span>
            <div>
              <h3>{project.frontendTitle}</h3>
              <p>{project.frontend}</p>
            </div>
          </div>
        </section>

        <section id="outcome" className="case-section outcome-section page-pad">
          <div className="case-section-label reveal">
            <span className="eyebrow">OUTCOME &amp; REFLECTION</span>
            <h2>
              A considered outcome.
              <br /> <span>A next question.</span>
            </h2>
          </div>
          <div className="case-copy reveal">
            <p className="case-lead">{project.outcome}</p>
            <blockquote>{project.reflection}</blockquote>
            <h3>{project.nextTitle}</h3>
            <ul>
              {project.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {project.source && (
              <a href={project.source} className="text-link" target="_blank" rel="noreferrer">
                View the live software page <ExternalLink size={17} />
              </a>
            )}
          </div>
        </section>

        <Link href={`/work/${next.slug}`} className="next-project page-pad" data-cursor="NEXT">
          <span className="eyebrow">KEEP EXPLORING</span>
          <div>
            <h2>
              {next.name}
              <span>.</span>
            </h2>
            <Plus size={62} />
          </div>
          <p>{next.short}</p>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
