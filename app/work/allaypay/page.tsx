import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import "@fontsource-variable/red-hat-display";
import "./allaypay.css";
import { Footer, Header, MotionLayer } from "@/components/SiteChrome";
import { getNextProject, getProject } from "@/lib/projects";
import AllayPayContent from "./AllayPayContent";

const project = getProject("allaypay")!;

export const metadata: Metadata = {
  title: `${project.name} — Case Study | Devender Singh`,
  description:
    "AllayPay: designing a B2B partner portal for managing merchants and a B2C marketing website for business owners, connected by one design system.",
};

export default function AllayPayPage() {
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
        <AllayPayContent />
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
