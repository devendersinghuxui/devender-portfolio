import { Building2, Code2, FileText, Handshake } from "lucide-react";
import AllayPayArt from "@/components/AllayPayArt";
import {
  CaseHero,
  CompTable,
  Decisions,
  EmpathyMap,
  Glance,
  Hmw,
  Insights,
  Journey,
  Methods,
  Outcome,
  Personas,
  SavingsCalculator,
  SectionHead,
  Takeaways,
} from "../allaypay-shared/CaseParts";

/*
 * NOTE FOR DEVENDER: research methods match what you confirmed (client meetings, client data, old-site audit).
 * Insights are written as the needs the redesign answered. Add real numbers from the client data where you have them.
 */

const SITEMAP: [string, string[]][] = [
  ["Solutions", ["High risk", "Zero cost processing", "Surcharging", "Dual pricing", "Cash discount", "Retail", "ACH & eCheck", "International", "3D Secure"]],
  ["Industries", ["Industry overview", "Industry pages", "Fast approvals"]],
  ["Partners", ["Referral partners & agents", "Partner benefits", "Partner portal sign-in"]],
  ["Developers", ["API integrations", "Gateway setup"]],
  ["Company", ["About", "Reviews", "Contact"]],
  ["Free quote", ["Savings calculator", "Quote form"]],
];

const PROGRAMS = [
  ["Surcharging", "A small, clearly disclosed fee on credit cards only. Debit stays fee-free."],
  ["Dual pricing", "Show a cash price and a card price, and let the customer choose."],
  ["Cash discount", "Reward cash payments with a discount instead of raising prices."],
] as const;

export default function WebsiteContent() {
  return (
    <>
      <CaseHero
        eyebrow="B2C · Marketing website · Fintech"
        name="AllayPay Website"
        tagline="Redesigning a payment processor’s website so business owners, including those other processors turn away, can understand the offer, see what they could save and ask for a quote."
        meta={[
          ["My role", "Senior UX/UI Designer"],
          ["Team", "Manager, developer, client team"],
          ["Scope", "Website redesign: new pages, features and UI"],
          ["Methods", "Client meetings · Data review · Site audit · Competitive analysis"],
        ]}
        links={[["Visit allaypay.com", "https://allaypay.com/"]]}
        cover={<AllayPayArt focus="website" variant="cover" />}
        sibling={{ href: "/work/allaypay", label: "Partner portal case study" }}
      />

      <Glance
        items={[
          [
            "The problem",
            "The client’s existing website could not keep up with the business. It needed new features, more pages and a new UI to speak to every audience AllayPay sells to.",
          ],
          [
            "What I did",
            "Ran requirement meetings, reviewed the client’s data, audited the old site and four competitors, then designed the new IA, pages and UI.",
          ],
          [
            "The result",
            "A website with a clear path for each audience, a savings calculator, plain-language pricing programs and a short route to a free quote.",
          ],
        ]}
      />

      {/* 01 Brief */}
      <section className="ap-section page-pad">
        <SectionHead no="01" label="The brief" title="A working site," accent="that had outgrown itself." />
        <div className="ap-brief">
          <blockquote>
            The client had all the data and an existing site they were working with. They wanted a new website with new
            features, more pages and a new UI.
            <small>The brief, in short</small>
          </blockquote>
          <div className="ap-brief-list">
            <div>
              <b>1</b>
              <p>
                <strong>New features</strong>Tools that help a business owner decide, not just read.
              </p>
            </div>
            <div>
              <b>2</b>
              <p>
                <strong>More pages</strong>Room for every service, industry and audience the business serves.
              </p>
            </div>
            <div>
              <b>3</b>
              <p>
                <strong>A new UI</strong>A modern, trustworthy look that matches a payments company.
              </p>
            </div>
            <div>
              <b>?</b>
              <p>
                <strong>My question</strong>Before adding pages, who is each page for, and what should they do next?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Research */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead
          no="02"
          label="Research"
          title="Start with what"
          accent="the client already knew."
          intro="The client had years of data and a live site. Instead of starting from a blank page, I used both as research material."
        />
        <Methods
          methods={[
            {
              title: "Client requirement meetings",
              text: "Sessions with the client team to understand business goals, services and who they sell to.",
              learned: ["Four audiences, not one", "Which services matter most to the business", "What “success” means: more quote requests"],
            },
            {
              title: "Client data review",
              text: "Went through the data the client shared about their customers, enquiries and services.",
              learned: ["Which industries enquire", "Where enquiries come from", "Questions customers keep asking"],
            },
            {
              title: "Old site audit",
              text: "Reviewed the existing site page by page for content, navigation, trust and the path to a quote.",
              learned: ["Gaps in services and pages", "Where the quote path was hard to find", "Content that needed plain language"],
            },
            {
              title: "Competitive analysis",
              text: "Compared AllayPay with high-risk payment processors that target the same business owners.",
              learned: ["What competitors do well", "Where they leave gaps", "Patterns users already expect"],
            },
          ]}
          note="This project did not include direct interviews with business owners. The personas below are proto-personas based on the client’s knowledge and data. Testing with real merchants is the next step."
        />
      </section>

      {/* 03 Insights */}
      <section className="ap-section page-pad">
        <SectionHead no="03" label="What we learned" title="Four needs" accent="shaped the redesign." />
        <Insights
          items={[
            [
              "Many audiences arrive through the same front door",
              "Business owners, high-risk merchants, referral partners and developers all land on the homepage, but each is looking for something different.",
              "Give each audience its own clear path from the top of the homepage.",
            ],
            [
              "Cost is the real question",
              "Business owners compare processors on fees, but “competitive rates” tells them nothing. They want to know what they would save.",
              "Add a savings calculator that turns a promise into a number.",
            ],
            [
              "High-risk merchants arrive already rejected",
              "Many have been declined or dropped by mainstream processors. They need to feel welcome and see that their industry is understood.",
              "Industry pages, fast-approval messaging and reviews from similar businesses.",
            ],
            [
              "Pricing programs are unfamiliar",
              "Surcharging, dual pricing and cash discount can cut fees, but the terms sound technical and risky to a small business owner.",
              "Explain each program in one plain sentence before any detail.",
            ],
          ]}
        />
      </section>

      {/* 04 Personas */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead
          no="04"
          label="Proto-personas"
          title="Three people,"
          accent="three different questions."
        />
        <Personas
          personas={[
            {
              name: "Maya",
              role: "Owner, online supplements store (high-risk)",
              initials: "MA",
              tone: "#ffd9d4",
              quote: "I’ve been dropped twice. I just need someone who’ll actually approve me.",
              context: "Runs an e-commerce store in an industry banks label high-risk. Lost her last account with little warning.",
              goals: ["Get approved quickly", "Keep sales running without interruption", "Understand the fees before signing"],
              frustrations: ["Sudden account closures", "Hidden fees and long contracts", "Being treated as a risk, not a customer"],
              needs: "Proof that AllayPay works with her industry, and a fast, simple quote.",
            },
            {
              name: "Raj",
              role: "Manager, furniture retail store",
              initials: "RJ",
              tone: "#dcdcff",
              quote: "If switching saves us money, show me how much. Then I’ll talk to you.",
              context: "Processes card payments in store and online. Happy enough with his current provider, but fees keep rising.",
              goals: ["Lower processing costs", "Keep his POS and accounting tools", "A provider who answers the phone"],
              frustrations: ["Fee statements he can’t read", "Sales calls with no numbers", "Switching feels like a hassle"],
              needs: "A savings estimate in seconds, and simple ways to cut card fees.",
            },
            {
              name: "Daniel",
              role: "Independent referral partner / agent",
              initials: "DN",
              tone: "#d4f1e4",
              quote: "I bring the merchants. I need a processor that pays fairly and keeps me in the loop.",
              context: "Refers merchants to processors for a share of the residuals. Compares partner programs before committing.",
              goals: ["Fair, transparent splits", "Fast approvals for his merchants", "Easy tools to track his portfolio"],
              frustrations: ["Unclear commission terms", "Merchants stuck in underwriting", "Chasing status by email"],
              needs: "A clear partner page and an easy way into the partner portal.",
            },
          ]}
        />
      </section>

      {/* 05 Empathy map */}
      <section className="ap-section page-pad">
        <SectionHead
          no="05"
          label="Empathy map"
          title="Inside Maya’s head"
          accent="when she lands on the site."
          intro="Our primary persona. If the site works for a business owner who has already been turned away, it works for most visitors."
        />
        <EmpathyMap
          who="Maya, high-risk store owner"
          says={["“Do you work with my industry?”", "“What will this actually cost me?”", "“How fast can I get approved?”"]}
          thinks={["Will they drop me like the last one?", "Is this another sales trap?", "I can’t afford downtime."]}
          does={["Compares 3–4 processors in tabs", "Searches for reviews", "Fills in a quote form only when convinced"]}
          feels={["Anxious about losing sales", "Tired of rejection", "Relieved when someone is upfront"]}
        />
      </section>

      {/* 06 Journey */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead
          no="06"
          label="Journey map"
          title="From search"
          accent="to first approved payment."
          intro="Maya’s path through the site, and the moments where the old experience lost her."
        />
        <Journey
          stages={[
            {
              stage: "Discover",
              doing: "Searches for a processor that accepts her industry.",
              mood: 2,
              pain: "Most results feel like generic payment sites.",
              opportunity: "Speak to high-risk merchants in the first screen.",
            },
            {
              stage: "Explore",
              doing: "Looks for her industry and how the service works.",
              mood: 3,
              pain: "Hard to find the page that matches her business.",
              opportunity: "Audience paths and industry pages from the homepage.",
            },
            {
              stage: "Compare",
              doing: "Weighs fees, contracts and reviews across tabs.",
              mood: 2,
              pain: "No numbers, only promises.",
              opportunity: "Savings calculator and plain pricing programs.",
            },
            {
              stage: "Request quote",
              doing: "Decides to share her details.",
              mood: 3,
              pain: "Unsure what happens after she submits.",
              opportunity: "Short form, privacy note, clear next steps.",
            },
            {
              stage: "Get approved",
              doing: "Hears back and starts processing.",
              mood: 5,
              pain: "Waiting without updates.",
              opportunity: "Set expectations on approval speed up front.",
            },
          ]}
        />
      </section>

      {/* 07 Competitive analysis */}
      <section className="ap-section page-pad">
        <SectionHead
          no="07"
          label="Competitive analysis"
          title="What others do,"
          accent="and the gaps we could own."
          intro="Two well-known high-risk processors compared with the redesigned AllayPay site, on the things our personas care about."
        />
        <CompTable
          columns={["AllayPay (redesign)", "PaymentCloud", "Durango Merchant Services"]}
          rows={[
            ["Separate path for each audience", "yes", "partial", "partial"],
            ["Dedicated industry pages", "yes", "yes", "yes"],
            ["Partner / agent program page", "yes", "yes", "yes"],
            ["Developer entry point", "yes", "partial", "partial"],
            ["Savings calculator", "yes", "no", "no"],
            ["Published rates", "no", "no", "no"],
            ["Pricing programs explained simply", "yes", "na", "na"],
            ["Customer reviews on the homepage", "yes", "yes", "yes"],
          ]}
          sources={[
            ["paymentcloudinc.com", "https://paymentcloudinc.com/"],
            ["durangomerchantservices.com", "https://durangomerchantservices.com/"],
          ]}
        />
        <Takeaways
          items={[
            ["Everyone hides the price", "None publish rates. A savings estimate was the most realistic way to talk about money first."],
            ["Industries are table stakes", "Both competitors list many high-risk industries. Missing them would cost trust immediately."],
            ["Developers are an afterthought", "Neither has a real developer entry point. A clear integrations path became a differentiator."],
          ]}
        />
      </section>

      {/* 08 Define */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead no="08" label="Define" title="Turning research" accent="into one clear problem." />
        <Hmw
          statement={
            <>
              Business owners, especially those turned away by other processors, need to <b>see quickly whether AllayPay
              fits them and what they would save</b>, because generic promises don’t give them enough confidence to ask
              for a quote.
            </>
          }
          questions={[
            "How might we help each visitor find their path within the first screen?",
            "How might we talk about cost honestly without publishing rates?",
            "How might we make high-risk merchants feel welcome, not judged?",
            "How might we explain pricing programs in a single sentence?",
          ]}
        />
      </section>

      {/* 09 IA */}
      <section className="ap-section page-pad">
        <SectionHead
          no="09"
          label="Information architecture"
          title="More pages,"
          accent="but a simpler map."
          intro="The new site grew to cover every service, industry and audience. Grouping pages by what the visitor wants to do kept the navigation short."
        />
        <div className="ap-sitemap">
          <div className="ap-sm-root">Home</div>
          <div className="ap-sm-line" />
          <div className="ap-sm-row" style={{ ["--n" as string]: SITEMAP.length }}>
            {SITEMAP.map(([group, pages]) => (
              <div className={`ap-sm-col${group === "Free quote" ? " new" : ""}`} key={group}>
                <b>{group}</b>
                {pages.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Decisions */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead no="10" label="Key design decisions" title="Every decision" accent="answers a research need." />
        <Decisions
          items={[
            [
              "Four audience paths at the top of the homepage",
              "Processing solutions, Industries, Partners and Developers sit right under the hero, so each visitor self-selects in one click instead of scrolling a generic page.",
              "Four equal cards compete for attention. We kept the main “Free quote” CTA visually stronger.",
            ],
            [
              "A savings calculator instead of a price table",
              "One slider for annual card volume shows an estimated yearly saving. It answers Raj’s question without publishing rates the business can’t commit to.",
              "It’s an estimate based on 3%. A clear footnote keeps it honest.",
            ],
            [
              "Pricing programs in one sentence each",
              "Surcharging, dual pricing and cash discount each get a plain-language summary first, with detail on their own pages.",
              "Short summaries leave out legal nuance, so each links to a full page.",
            ],
            [
              "Trust where doubt appears",
              "Reviews from real businesses, partner logos and a privacy note sit right before the quote form, the moment Maya hesitates most.",
              "More content above the form makes the page longer. We kept the form itself short.",
            ],
          ]}
        />
      </section>

      {/* 11 Solution */}
      <section className="ap-section ap-site-sec page-pad">
        <SectionHead no="11" label="The solution" title="Making payments" accent="easy to choose." />
        <div className="ap-web-grid">
          <article className="ap-web-card">
            <span className="ap-web-no">A</span>
            <h3>Route each visitor to their path</h3>
            <p>Four entry points near the top, one for each audience, instead of one long generic page.</p>
            <ul className="ap-audiences">
              {(
                [
                  [Building2, "Processing solutions", "Business owners comparing processors"],
                  [FileText, "Industries we serve", "High-risk and hard-to-place businesses"],
                  [Handshake, "Referral partners", "Agents who bring merchants to AllayPay"],
                  [Code2, "Developer integrations", "Teams connecting their systems by API"],
                ] as const
              ).map(([Icon, name, who]) => (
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

      <Outcome
        no="12"
        lead="The new website is live at allaypay.com. It gives each audience its own path, puts a savings estimate in front of business owners, explains pricing programs plainly and keeps the route to a free quote short. It shares one design language with the AllayPay partner portal."
        quote="Adding pages is easy. The hard part is making sure every new page knows who it is for and what they should do next."
        measures={[
          "Quote-form conversion rate, before and after the redesign.",
          "How many visitors use the calculator, and how many of them request a quote.",
          "Which audience path visitors choose from the homepage.",
          "Usability tests with high-risk merchants, to validate the proto-personas.",
        ]}
      />
    </>
  );
}
