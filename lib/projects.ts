export type ProjectSlug = "allaypay" | "allaypay-website" | "foodieland" | "golfvx" | "opd-saathi";

export type Project = {
  slug: ProjectSlug;
  number: string;
  name: string;
  category: string;
  kind: string;
  color: string;
  title: string;
  short: string;
  role: string;
  tools: string;
  scope: string;
  status: string;
  overview: string;
  ownership: string;
  problem: string;
  constraint: string;
  challengeTitle: string;
  decisions: [string, string][];
  exploreHint: string;
  exploreCaption: string;
  frontendTitle: string;
  frontend: string;
  outcome: string;
  reflection: string;
  nextTitle: string;
  next: string[];
  source?: string;
};

const DEFAULT_CAPTION =
  "Reconstructed portfolio exploration with sample content. It illustrates the design approach and is not a production screenshot.";

export const PROJECTS: Project[] = [
  {
    slug: "allaypay",
    number: "01",
    name: "AllayPay Portal",
    category: "B2B · Partner portal · Fintech",
    kind: "Product design",
    color: "#e1ddff",
    title: "Making complex payment operations feel clear.",
    short: "A partner portal where agents follow every merchant from prevet to monthly residuals.",
    role: "Senior UX/UI Designer",
    tools: "Figma · Design systems · Prototyping",
    scope: "Enterprise portal + marketing website",
    status: "Client project",
    overview:
      "AllayPay needed a single portal for managing merchant customers. Teams previously worked across Salesforce and manual spreadsheets. I designed the enterprise experience from scratch, alongside a marketing website that made the payment offering easier to understand.",
    ownership:
      "I owned the end-to-end UX/UI design: requirements, information architecture, user flows, interface design, a reusable design system and dark mode. I worked with my manager, a developer and the client team through iterative reviews to refine the direction.",
    problem:
      "Merchant information was spread across tools and spreadsheets. The challenge was to connect onboarding, settlements, chargebacks, risk and support tickets in a portal that helped teams understand the current state and the next action.",
    constraint:
      "The portal had custom business requirements rather than a template-shaped workflow. The marketing website also had limited brand assets, so the experience required a coherent graphic language alongside its interface design.",
    challengeTitle: "Clarity when the details matter.",
    decisions: [
      [
        "Start with the operational hierarchy",
        "Group related business information and payment activity into clear dashboard sections. Keep the most useful summary visible, then let users move into detailed records.",
      ],
      [
        "Build a reusable visual system",
        "Define consistent navigation, data tables, form controls and status treatments so new portal screens feel familiar. Use contrast and spacing to support dense financial data.",
      ],
      [
        "Treat dark mode as a complete system",
        "Adapt surfaces, text, borders and status colors together. Preserve readable data and a clear hierarchy across both themes.",
      ],
      [
        "Carry trust into the website",
        "Translate the product’s visual language into a custom responsive marketing experience, with clear content hierarchy and purpose-built graphics.",
      ],
    ],
    exploreHint: "Try the light and dark themes.",
    exploreCaption: DEFAULT_CAPTION,
    frontendTitle: "A consistent experience across the details",
    frontend:
      "A shared design language connected the portal and marketing website. Navigation, content hierarchy, reusable components and clear status treatments made the experience consistent across screens. The interactive exploration above demonstrates the light and dark themes using illustrative data.",
    outcome:
      "The delivered design brought the client’s merchant workflows into a single portal, supported by a reusable component system and dark mode. The website extended that visual language into a clear introduction to the product. Business impact still needs to be assessed through task performance and user feedback.",
    reflection:
      "The strongest enterprise interfaces reduce interpretation: users should understand what a number represents, what a status means and which action comes next.",
    nextTitle: "What I would evaluate next",
    next: [
      "Evaluate task completion for common payment and user-management flows.",
      "Check table usability with realistic record volumes and long labels.",
      "Continue accessibility checks across both themes.",
    ],
  },
  {
    slug: "allaypay-website",
    number: "02",
    name: "AllayPay Website",
    category: "B2C · Marketing website · Fintech",
    kind: "Website redesign",
    color: "#ffe1dd",
    title: "Making payments easy to choose.",
    short: "A website redesign that helps business owners find their path, see what they could save and ask for a quote.",
    role: "Senior UX/UI Designer",
    tools: "Figma · Research · Prototyping",
    scope: "Website redesign",
    status: "Client project",
    overview: "Full case study at /work/allaypay-website.",
    ownership: "",
    problem: "",
    constraint: "",
    challengeTitle: "",
    decisions: [],
    exploreHint: "",
    exploreCaption: DEFAULT_CAPTION,
    frontendTitle: "",
    frontend: "",
    outcome: "",
    reflection: "",
    nextTitle: "",
    next: [],
  },
  {
    slug: "foodieland",
    number: "02",
    name: "Foodieland",
    category: "Front-end development · Events website · Next.js",
    kind: "Front-end development",
    color: "#ffd23f",
    title: "A festival website that keeps up with every season.",
    short: "Rebuilding a food festival’s website from WordPress to Next.js, so new events are a data update, not a new page.",
    role: "Responsive UI implementation",
    tools: "Responsive layouts · Component systems",
    scope: "Recipe discovery + responsive experience",
    status: "UI implementation project",
    overview:
      "Foodieland is a recipe and culinary platform built around browsing visual content and finding something worth cooking. My contribution was translating supplied designs into a responsive interface, preserving their hierarchy and making discovery controls work across screen sizes.",
    ownership:
      "I owned the responsive UI implementation, reusable components and discovery interactions. This project shows how I carried an existing visual direction into a usable experience; I did not lead its original user research or product strategy.",
    problem:
      "Recipe discovery needs appetizing imagery and readable content, but a rich visual experience can become slow or difficult to scan on smaller screens. The implementation needed to balance editorial quality with practical discovery.",
    constraint:
      "Large recipe images, long titles and variable content lengths place pressure on both performance and layout. Components need to remain consistent without assuming every card contains identical text.",
    challengeTitle: "Rich content. Frictionless discovery.",
    decisions: [
      [
        "Design the component around real content",
        "Give recipe titles room to wrap, keep metadata consistent and use stable image proportions so browsing feels orderly even when the content varies.",
      ],
      [
        "Make narrowing the collection immediate",
        "Use clear discovery controls and keep filtered results close to them. Communicate the active choice through text and state, not color alone.",
      ],
      [
        "Adapt the reading rhythm",
        "Move from multi-column browsing on desktop to a comfortable single-column experience on mobile. Keep images, headings and recipe details in a useful order.",
      ],
      [
        "Build with performance in mind",
        "Use server-rendered content and optimized media patterns to support initial rendering, search visibility and a smoother browsing experience.",
      ],
    ],
    exploreHint: "Choose a category to narrow the recipes.",
    exploreCaption: DEFAULT_CAPTION,
    frontendTitle: "The responsive UI contribution",
    frontend:
      "The interface keeps category states explicit, recipe metadata consistent and long titles readable. Responsive components preserve the browsing hierarchy on smaller screens. Try a category above to see how the collection narrows.",
    outcome:
      "The result was a responsive recipe experience with reusable UI and working discovery interactions. The next step would be to evaluate how quickly people find a suitable recipe and where browsing becomes difficult. No usability or traffic improvements have been quantified.",
    reflection:
      "An interface should remain intentional when the title is longer, the screen is narrower or the image arrives later.",
    nextTitle: "What I would evaluate next",
    next: [
      "Measure image loading and Core Web Vitals on real devices.",
      "Test whether readers can quickly find recipes that meet their needs.",
      "Review keyboard navigation and the clarity of filter states.",
    ],
  },
  {
    slug: "golfvx",
    number: "03",
    name: "Golf VX",
    category: "Product website · Sports technology",
    kind: "UX/UI design",
    color: "#dfeacf",
    title: "Turning a technical product into an intuitive story.",
    short: "A software-page redesign that makes play, practice and competition easier to understand.",
    role: "UX/UI Designer",
    tools: "Figma · Responsive UI · Visual design",
    scope: "Software page redesign",
    status: "Client project",
    overview:
      "Golf VX’s software connects simulator play, practice and competition. I redesigned the software website page to bring its capabilities into a clearer visual hierarchy and make the experience easier for prospective customers to explore.",
    ownership:
      "My role centered on the website’s UX/UI: page structure, feature presentation, responsive layouts and visual consistency. The portfolio focus is the communication of the software, rather than claiming ownership of the simulator software itself.",
    problem:
      "A feature-rich simulator can be difficult to communicate through a single page. Prospective customers need to understand what they can do with the product before diving into technical details.",
    constraint:
      "The page needed to speak to different interests—playing courses, improving performance and competing—while still reading as one coherent product experience.",
    challengeTitle: "Make the product easy to understand.",
    decisions: [
      [
        "Organize around user intent",
        "Use Play, Practice and Competition as recognizable entry points. Let the visitor begin with what they want to do and then understand the supporting features.",
      ],
      [
        "Give each capability a clear hierarchy",
        "Pair a concise benefit-led heading with supporting detail. Separate primary messages from secondary specifications to reduce scanning effort.",
      ],
      [
        "Make visual consistency do the work",
        "Align typography, spacing, feature modules and interactions across sections. A shared system helps a broad product offering feel connected.",
      ],
      [
        "Preserve the story on mobile",
        "Reorder feature blocks into a linear reading experience with clear headings and reachable controls, rather than shrinking the desktop composition.",
      ],
    ],
    exploreHint: "Explore Play, Practice and Competition.",
    exploreCaption: DEFAULT_CAPTION,
    frontendTitle: "A consistent experience across the details",
    frontend:
      "This case study focuses on UX/UI design and responsive specification. The interface exploration demonstrates how the three product modes can be presented through a consistent web component.",
    outcome:
      "The redesign gives the software page a more deliberate structure around Play, Practice and Competition. Its portfolio value is the design approach and page hierarchy; conversion or engagement changes have not been quantified.",
    reflection:
      "When a product has many features, the design should first answer a visitor’s practical question: what can I do with it?",
    nextTitle: "What I would evaluate next",
    next: [
      "Test whether visitors can identify the right software mode for their needs.",
      "Compare understanding of benefits before and after the redesign.",
      "Validate the inquiry path across desktop and mobile.",
    ],
    source: "https://golfvx.com/software/",
  },
  {
    slug: "opd-saathi",
    number: "04",
    name: "OPD Saathi",
    category: "Healthcare · Service design",
    kind: "Product concept",
    color: "#d9eee7",
    title: "Less time in queues. More clarity in care.",
    short: "A patient app and hospital-desk concept for navigating government hospital OPD visits.",
    role: "UX/UI Designer",
    tools: "Figma · Journey mapping · Research planning",
    scope: "Patient app + hospital-desk journey",
    status: "Independent concept · Early research",
    overview:
      "OPD Saathi is a mobile app and hospital-desk system concept for government hospital OPDs. It aims to connect token booking, registration, the paper parchi and next-step guidance into one understandable patient journey.",
    ownership:
      "I am shaping the problem framing, early survey research, service journey and interface concept. Initial survey responses inform the direction; proposed workflows and assumptions still need validation with patients and hospital staff.",
    problem:
      "Patients may need to stand in multiple lines to register, collect a parchi and wait for a consultation. Uncertain waiting times and unclear directions between the doctor, lab and pharmacy can add friction to an already stressful visit.",
    constraint:
      "The proposed system must fit hospital operations, include people without smartphones and avoid adding digital work for doctors. Doctors continue writing on the paper parchi; the concept digitizes the surrounding journey.",
    challengeTitle: "Designing around the whole hospital visit.",
    decisions: [
      [
        "Prepare before the visit",
        "Let patients request a token and share their health concern from home. Keep the booking task short, with clear hospital, department and visit details.",
      ],
      [
        "Connect arrival with one check-in",
        "Use one QR-based arrival step to connect registration, parchi collection and queue entry. A hospital desk supports patients who need help or do not use the app.",
      ],
      [
        "Explain the wait",
        "Show an estimated wait and the current visit step, rather than leaving the patient to interpret an unexplained token number. Estimates remain uncertain and must be validated with hospital staff.",
      ],
      [
        "Guide the next step",
        "After consultation, provide clear guidance to the lab or pharmacy while keeping the doctor’s paper workflow. The proposed service supports continuity around the consultation.",
      ],
    ],
    exploreHint: "Walk through a sample patient visit.",
    exploreCaption:
      "Reconstructed portfolio exploration with sample content. A local walkthrough; no hospital booking or live queue connection.",
    frontendTitle: "A consistent experience across the details",
    frontend:
      "The portfolio prototype contains a local walkthrough of the proposed patient journey. It uses sample data only and does not book hospital appointments, process health information or connect to a live queue.",
    outcome:
      "The current outcome is an initial service journey and a testable concept. In the early survey, 76.9% of respondents reported registering at a counter. The sample leaned towards ages 18–30, so further research should include older patients and people who need assisted registration. Queue reduction and adoption remain hypotheses to evaluate.",
    reflection:
      "A hospital experience needs a service design as much as an app: the desk, the paper parchi, staff routines and patients without smartphones all matter.",
    nextTitle: "What I want to validate",
    next: [
      "Ask patients which queues and uncertainties cause the most difficulty.",
      "Test whether patients understand QR check-in and estimated wait information.",
      "Validate assisted registration and the paper workflow with hospital staff.",
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
