import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import "@fontsource-variable/manrope";
import "./opd-saathi.css";
import { Footer, Header, MotionLayer } from "@/components/SiteChrome";
import { getNextProject, getProject } from "@/lib/projects";
import OpdSaathiContent from "./OpdSaathiContent";
import OpdSaathiInteractions from "./OpdSaathiInteractions";

const project = getProject("opd-saathi")!;

export const metadata: Metadata = {
  title: `${project.name} — Case Study | Devender Singh`,
  description:
    "OPD Saathi: a UX case study exploring a clearer government hospital journey, from planning a visit to collecting a parchi and following the queue.",
};

export default function OpdSaathiPage() {
  const next = getNextProject(project.slug);

  return (
    <div id="page-top">
      <Header />
      <MotionLayer />
      <main id="main" className="opd-cs">
        <div className="opd-cs-back page-pad">
          <Link href="/#work" className="case-back">
            Selected work <Plus size={15} />
          </Link>
        </div>
        <OpdSaathiContent />
      </main>
      <OpdSaathiInteractions />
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
      <Footer />
    </div>
  );
}
