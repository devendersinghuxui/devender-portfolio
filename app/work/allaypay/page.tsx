import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import "@fontsource-variable/red-hat-display";
import "../allaypay-shared/case.css";
import { Footer, Header, MotionLayer } from "@/components/SiteChrome";
import { getNextProject, getProject } from "@/lib/projects";
import PortalContent from "./PortalContent";

const project = getProject("allaypay")!;

export const metadata: Metadata = {
  title: `${project.name} — Case Study | Devender Singh`,
  description:
    "AllayPay Partner Portal: research, proto-personas, journey mapping and competitive analysis behind a portal where agents manage merchants from prevet to residuals.",
};

export default function AllayPayPortalPage() {
  const next = getNextProject(project.slug);

  return (
    <div id="top">
      <Header />
      <MotionLayer />
      <main id="main" className="ap-cs">
        <div className="ap-back page-pad">
          <Link href="/#work" className="case-back">
            Selected work <Plus size={15} />
          </Link>
        </div>
        <PortalContent />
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
