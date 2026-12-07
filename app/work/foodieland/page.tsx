import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import "../allaypay-shared/case.css";
import "./foodieland.css";
import { Footer, Header, MotionLayer } from "@/components/SiteChrome";
import { getNextProject, getProject } from "@/lib/projects";
import FoodielandContent from "./FoodielandContent";

const project = getProject("foodieland")!;

export const metadata: Metadata = {
  title: `${project.name} — Case Study | Devender Singh`,
  description:
    "Foodieland: rebuilding a food festival website from WordPress to Next.js with reusable, data-driven components.",
};

export default function FoodielandPage() {
  const next = getNextProject(project.slug);
  return (
    <div id="top">
      <Header />
      <MotionLayer />
      <main id="main" className="ap-cs fl-cs">
        <div className="ap-back page-pad">
          <Link href="/#work" className="case-back">
            Selected work <Plus size={15} />
          </Link>
        </div>
        <FoodielandContent />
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
