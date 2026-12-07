import { ArrowRight, Building2, ChartColumn, FileCheck2, LifeBuoy, Plug, Search, Sheet, Wallet } from "lucide-react";
import AllayPayArt from "@/components/AllayPayArt";
import Interface from "@/components/Interface";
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
  SectionHead,
  Takeaways,
} from "../allaypay-shared/CaseParts";

/*
 * NOTE FOR DEVENDER: research methods match what you confirmed (client meetings, client data, audit of the old workflow).
 * Add real numbers from the client data (merchants, partners, screens, components) where you have them.
 */

const LIFECYCLE = [
  { stage: "Qualify", items: [[Search, "Prevet", "Check whether a merchant is a good fit before a full application."]] },
  { stage: "Apply", items: [[FileCheck2, "Application", "Submit the merchant application and follow its status."]] },
  { stage: "Go live", items: [[Plug, "Integration", "Connect the merchant’s gateway and systems to start processing."]] },
  {
    stage: "Run",
    items: [
      [LifeBuoy, "Support", "Raise and follow tickets for a merchant."],
      [ChartColumn, "Reporting", "See processing activity across the portfolio."],
    ],
  },
  { stage: "Earn", items: [[Wallet, "Residuals", "Understand what each merchant earns the partner."]] },
] as const;

export default function PortalContent() {
  return (
    <>
      <CaseHero
        eyebrow="B2B · Partner portal · Fintech"
        name="AllayPay Portal"
        tagline="Designing a portal where partners follow every merchant from first check to monthly residuals, instead of chasing status across Salesforce and spreadsheets."
        meta={[
          ["My role", "Senior UX/UI Designer"],
          ["Team", "Manager, developer, client team"],
          ["Scope", "Partner portal from scratch + design system + dark mode"],
          ["Methods", "Client meetings · Data review · Workflow audit · Competitive analysis"],
        ]}
        links={[["Partner portal sign-in", "https://portal.allaypay.com/login"]]}
        cover={<AllayPayArt focus="portal" variant="cover" />}
        sibling={{ href: "/work/allaypay-website", label: "Website case study" }}
      />

      <Glance
        items={[
          [
            "The problem",
            "Merchant information lived in Salesforce and manual spreadsheets. Partners had no single place to see where a merchant stood or what they had earned.",
          ],
          [
            "What I did",
            "Ran requirement meetings, reviewed the client’s data and workflow, compared four partner portals, then designed the IA, flows, UI, design system and dark mode.",
          ],
          [
            "The result",
            "One portal built around the merchant lifecycle in six modules, with status and residuals visible at a glance, in light and dark themes.",
          ],
        ]}
      />

      {/* 01 Before / after */}
      <section className="ap-section ap-dark page-pad">
        <SectionHead no="01" label="The starting point" title="From scattered tools" accent="to one source of truth." />
        <div className="ap-ba">
          <div className="ap-before">
            <span className="ap-ba-label">Before</span>
            <div className="ap-tools">
              <span>
                <Sheet size={18} /> Spreadsheets
              </span>
              <span>
                <Building2 size={18} /> Salesforce
              </span>
              <span>
                <LifeBuoy size={18} /> Separate support threads
              </span>
            </div>
            <p>A merchant’s status depended on which file, tool or person you asked.</p>
          </div>
          <div className="ap-arrow" aria-hidden="true">
            <ArrowRight size={28} />
          </div>
          <div className="ap-after">
            <span className="ap-ba-label">After</span>
            <div className="ap-one">
              <i className="ap-logo-lg" />
              <strong>Partner portal</strong>
              <small>One merchant record · One status · One next step</small>
            </div>
            <p>Onboarding, support, reporting and residuals connected in a single place.</p>
          </div>
        </div>
      </section>

      {/* 02 Research */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead
          no="02"
          label="Research"
          title="Understand the work"
          accent="before designing screens."
          intro="The client knew their partners and had the data. I used meetings, that data and an audit of the existing workflow to understand how merchant work really happened."
        />
        <Methods
          methods={[
            {
              title: "Client requirement meetings",
              text: "Sessions with the client team on business rules, partner types and the steps a merchant goes through.",
              learned: ["The six stages of a merchant’s life", "Who needs to see what", "Custom rules, not a template workflow"],
            },
            {
              title: "Client data review",
              text: "Went through the merchant, application and residual data the client shared.",
              learned: ["Which fields partners actually use", "How statuses were recorded", "How residuals were reported"],
            },
            {
              title: "Workflow audit",
              text: "Mapped how work moved between Salesforce, spreadsheets and support threads.",
              learned: ["Where information was duplicated", "Where status got lost", "Manual steps a portal could remove"],
            },
            {
              title: "Competitive analysis",
              text: "Reviewed partner portals from four payment companies that serve the same agents and ISOs.",
              learned: ["Features partners expect", "How residuals are presented", "Where existing tools feel heavy"],
            },
          ]}
          note="This project did not include direct interviews with partners. The personas below are proto-personas based on the client’s knowledge and data. Usability testing with partners is the next step."
        />
      </section>

      {/* 03 Insights */}
      <section className="ap-section page-pad">
        <SectionHead no="03" label="What we learned" title="Four insights" accent="shaped the portal." />
        <Insights
          items={[
            [
              "“Where is my merchant?” is the question",
              "Partners spend their time following merchants through prevet, application and integration. Status was the information that most often got lost between tools.",
              "Make status the first thing on every merchant record and list.",
            ],
            [
              "The work follows a lifecycle",
              "Every merchant moves through the same stages, from first check to monthly residuals. The old tools organised data by system, not by stage.",
              "Organise the navigation around the merchant lifecycle.",
            ],
            [
              "Residuals have to be explainable",
              "A residual total means little if a partner can’t see which merchants it came from. Trust in the program depends on it.",
              "Break residuals down by merchant and month.",
            ],
            [
              "Dense data, long sessions",
              "Partners manage many merchants and come back daily. Tables, numbers and statuses need a strong hierarchy and a comfortable theme.",
              "Summary first, detail on demand, and a full dark mode.",
            ],
          ]}
        />
      </section>

      {/* 04 Personas */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead no="04" label="Proto-personas" title="Three roles," accent="one shared portfolio." />
        <Personas
          personas={[
            {
              name: "Carlos",
              role: "Independent sales agent",
              initials: "CA",
              tone: "#dcdcff",
              quote: "I just want to know where my merchants are without emailing anyone.",
              context: "Brings new merchants to AllayPay and manages a growing portfolio on his own, often from his phone between meetings.",
              goals: ["Board merchants fast", "Know each merchant’s status", "See what he earns each month"],
              frustrations: ["Chasing updates by email", "Spreadsheets that go out of date", "Residuals he can’t check"],
              needs: "A status-first merchant list and a clear residuals breakdown.",
            },
            {
              name: "Dana",
              role: "Agency owner managing sub-agents",
              initials: "DA",
              tone: "#ffd9d4",
              quote: "I need the whole picture: my team, our merchants and what we earned.",
              context: "Runs a small agency with several agents. Responsible for growth, payouts and keeping merchants happy.",
              goals: ["Track portfolio performance", "Spot stuck applications early", "Report residuals to her team"],
              frustrations: ["No overview across agents", "Manual reporting every month", "Problems found too late"],
              needs: "Portfolio-level reporting with the ability to drill into any merchant.",
            },
            {
              name: "Priya",
              role: "Partner support, AllayPay",
              initials: "PR",
              tone: "#d4f1e4",
              quote: "Half my day is answering “what’s the status?” questions.",
              context: "Supports partners with applications, integrations and tickets. Works across several internal tools.",
              goals: ["Resolve tickets quickly", "Fewer repeat status questions", "One record per merchant"],
              frustrations: ["Switching between tools", "Duplicate information", "Partners without context"],
              needs: "Partners who can serve themselves, and support tied to the merchant record.",
            },
          ]}
        />
      </section>

      {/* 05 Empathy */}
      <section className="ap-section page-pad">
        <SectionHead
          no="05"
          label="Empathy map"
          title="A day in Carlos’s"
          accent="merchant portfolio."
          intro="Our primary persona. Agents bring the merchants, so their experience decides whether the program grows."
        />
        <EmpathyMap
          who="Carlos, independent sales agent"
          says={["“Has Brightway been approved yet?”", "“Why is this month’s residual lower?”", "“Can I see this on my phone?”"]}
          thinks={["I’m losing deals while I wait.", "Am I being paid correctly?", "There must be an easier way."]}
          does={["Keeps his own spreadsheet", "Emails and calls support for updates", "Checks residual reports line by line"]}
          feels={["Frustrated by waiting", "Unsure about his earnings", "Confident when he has the full picture"]}
        />
      </section>

      {/* 06 Journey */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead
          no="06"
          label="Journey map"
          title="One merchant,"
          accent="from prevet to residuals."
          intro="How Carlos moved a merchant through the old workflow, and what the portal needed to fix at each step."
        />
        <Journey
          stages={[
            {
              stage: "Prevet",
              doing: "Checks if a new merchant is a fit before applying.",
              mood: 3,
              pain: "Answer comes by email, sometimes days later.",
              opportunity: "Prevet inside the portal with a clear result.",
            },
            {
              stage: "Application",
              doing: "Submits documents and waits for underwriting.",
              mood: 2,
              pain: "No visibility once submitted.",
              opportunity: "Step-by-step status with what’s missing.",
            },
            {
              stage: "Integration",
              doing: "Helps the merchant connect and go live.",
              mood: 3,
              pain: "Technical steps tracked outside the record.",
              opportunity: "Integration checklist on the merchant record.",
            },
            {
              stage: "Support",
              doing: "Raises issues for the merchant.",
              mood: 2,
              pain: "Tickets live apart from the merchant.",
              opportunity: "Tickets linked to the merchant, with status.",
            },
            {
              stage: "Residuals",
              doing: "Checks monthly earnings.",
              mood: 4,
              pain: "Totals without a breakdown.",
              opportunity: "Residuals by merchant and by month.",
            },
          ]}
        />
      </section>

      {/* 07 Competitive */}
      <section className="ap-section page-pad">
        <SectionHead
          no="07"
          label="Competitive analysis"
          title="Feature parity is easy."
          accent="Clarity is the gap."
          intro="Four partner portals from payment companies that court the same agents and ISOs, compared using what each company publishes about its tool."
        />
        <CompTable
          columns={["AllayPay Portal", "PaymentCloud Stratus", "CardConnect CoPilot", "NMI Merchant Central"]}
          rows={[
            ["Application submission & tracking", "yes", "yes", "yes", "yes"],
            ["Prevet before a full application", "yes", "na", "na", "na"],
            ["Residual reporting", "yes", "partial", "yes", "yes"],
            ["Sub-agent splits & payouts", "na", "na", "yes", "yes"],
            ["Support tickets in the portal", "yes", "na", "yes", "na"],
            ["Chargeback / dispute visibility", "na", "na", "yes", "yes"],
            ["White-label option", "na", "yes", "na", "na"],
            ["Navigation built around the merchant lifecycle", "yes", "na", "na", "na"],
            ["Dark mode", "yes", "na", "na", "na"],
          ]}
          sources={[
            ["PaymentCloud partners", "https://paymentcloudinc.com/partners/"],
            ["CardConnect CoPilot", "https://cardconnect.com/company/copilot"],
            ["NMI Merchant Central", "https://www.nmi.com/merchant-central"],
          ]}
        />
        <Takeaways
          items={[
            ["Everyone tracks applications and residuals", "These are table stakes. Leaving either out would make the portal feel unfinished."],
            ["Competitors sell features, not flow", "Their pages list capabilities. None describe how a partner moves a merchant from start to finish."],
            ["Room to compete on clarity", "A lifecycle-based structure and readable status could set AllayPay apart, especially for independent agents."],
          ]}
        />
      </section>

      {/* 08 Define */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead no="08" label="Define" title="Turning research" accent="into one clear problem." />
        <Hmw
          statement={
            <>
              Partners need <b>one place to see where every merchant stands and what it earns them</b>, because
              information spread across Salesforce, spreadsheets and email costs them time, deals and trust.
            </>
          }
          questions={[
            "How might we make a merchant’s status obvious at a glance?",
            "How might we structure the portal the way partners already think about their work?",
            "How might we make residuals easy to understand and trust?",
            "How might we keep dense financial data readable during long sessions?",
          ]}
        />
      </section>

      {/* 09 IA */}
      <section className="ap-section page-pad">
        <SectionHead
          no="09"
          label="Information architecture"
          title="The merchant lifecycle"
          accent="became the navigation."
          intro="The portal’s six modules follow the order a partner works in, so the menu itself explains where a merchant stands."
        />
        <ol className="ap-flow">
          {LIFECYCLE.map((step, i) => (
            <li key={step.stage}>
              <span className="ap-stage-no">
                {String(i + 1).padStart(2, "0")} · {step.stage}
              </span>
              {step.items.map(([Icon, name, text]) => (
                <div className="ap-module" key={name}>
                  <span>
                    <Icon size={19} />
                  </span>
                  <b>{name}</b>
                  <p>{text}</p>
                </div>
              ))}
            </li>
          ))}
        </ol>
      </section>

      {/* 10 Decisions */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead no="10" label="Key design decisions" title="Every decision" accent="answers a research need." />
        <Decisions
          items={[
            [
              "Organise the portal around the merchant lifecycle",
              "Navigation follows the path a merchant takes: prevet, application, integration, then support, reporting and residuals. A partner can tell where any merchant is and what comes next.",
              "Some data belongs to more than one stage. Merchant records link across modules instead of duplicating it.",
            ],
            [
              "Summary first, detail on demand",
              "Each section opens with the few numbers and statuses partners check most. Full tables and history sit one step deeper.",
              "Power users need one extra click for full detail. Saved filters soften this.",
            ],
            [
              "One status language everywhere",
              "The same words and colours for each status (Approved, In review, Live) across lists, records and reports, so nobody has to interpret them.",
              "A fixed set of statuses needed agreement from the client’s operations team.",
            ],
            [
              "Dark mode as a complete system",
              "Surfaces, text, borders and status colours were adapted together, not inverted, so tables and pills stay readable in both themes.",
              "Every component needed two tested versions, which added design and QA time.",
            ],
          ]}
        />
      </section>

      {/* 11 Solution */}
      <section className="ap-section page-pad">
        <div className="ap-head ap-head-row">
          <div>
            <span className="eyebrow">11 / The solution</span>
            <h2>
              Light, dark,
              <br />
              <em>equally clear.</em>
            </h2>
          </div>
          <p>Try the moon icon in the dashboard to switch themes.</p>
        </div>
        <div className="interactive-stage ap-stage-box" style={{ ["--case-color" as string]: "#e1ddff" }}>
          <Interface slug="allaypay" interactive />
        </div>
        <p className="ap-caption">Interactive reconstruction with sample data. Not a production screenshot.</p>
      </section>

      <Outcome
        no="12"
        lead="The partner portal brought merchant work that lived in Salesforce and spreadsheets into one place, organised around the merchant lifecycle. A reusable component system and full dark mode support it, and it shares one design language with the AllayPay website."
        quote="The best enterprise interfaces reduce interpretation. A partner should know what a number means, what a status means and which action comes next."
        measures={[
          "Time for a partner to find a merchant’s current status.",
          "Number of “what’s the status?” support tickets, before and after.",
          "Task completion for prevet and application flows in usability tests.",
          "Table usability with realistic merchant volumes and long business names.",
        ]}
      />
    </>
  );
}
