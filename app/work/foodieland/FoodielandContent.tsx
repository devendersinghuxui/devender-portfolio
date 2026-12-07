import { ArrowRight, Clapperboard, LayoutTemplate, ListMusic, Megaphone, Menu, Sparkles, Ticket } from "lucide-react";
import FoodielandArt from "@/components/FoodielandArt";
import { CaseHero, Decisions, Glance, Outcome, SectionHead } from "../allaypay-shared/CaseParts";
import EventEditor from "./EventEditor";

/*
 * NOTE FOR DEVENDER: based on what you shared: client hosts food-stall events, the old WordPress site made
 * events and UI updates hard, the team rebuilt the client's design in Next.js, events are updated in code as data.
 */

const COMPONENTS = [
  [Menu, "SiteHeader", "Logo, locations menu, main links and the Get tickets button.", "locations[]"],
  [Megaphone, "EventHero", "Headline, city, venue and dates for the next event.", "nextEvent"],
  [LayoutTemplate, "ExploreCards", "Schedule, Activations and Talents cards with links.", "cards[]"],
  [Clapperboard, "SeasonRecap", "Title, intro and the season’s recap video.", "recap"],
  [Sparkles, "SocialWall", "“What the nation is saying” posts from social media.", "posts[]"],
  [ListMusic, "PlaylistBlock", "This year’s performers playlist with a link out.", "playlist"],
  [Ticket, "TicketsCTA", "Ticket links that follow the current event.", "nextEvent.tickets"],
] as const;

export default function FoodielandContent() {
  return (
    <>
      <CaseHero
        eyebrow="Front-end development · Events website · Next.js"
        name="Foodieland"
        tagline="Rebuilding a food festival’s website from WordPress to Next.js, so a new city, new dates or a new season is a data update, not a new page."
        meta={[
          ["My role", "Front-end developer"],
          ["Team", "Development team, client’s design"],
          ["Scope", "WordPress → Next.js rebuild"],
          ["Stack", "Next.js · React · Reusable components"],
        ]}
        links={[["Visit foodielandnm.com", "https://foodielandnm.com/"]]}
        cover={<FoodielandArt variant="cover" />}
        caption="Illustrative reconstruction of the site and its event data. Not a production screenshot."
      />

      <Glance
        items={[
          [
            "The problem",
            "The site ran on WordPress. Managing events was difficult, and every UI update meant fighting the theme’s limits to build something new.",
          ],
          [
            "What I did",
            "As part of the development team, I built the client’s design in Next.js as reusable section components driven by event data.",
          ],
          [
            "The result",
            "New events and seasonal updates no longer need new sections or new CSS. The team edits the data and the existing components render it.",
          ],
        ]}
      />

      {/* 01 Context */}
      <section className="ap-section page-pad">
        <SectionHead
          no="01"
          label="The context"
          title="A festival that moves,"
          accent="a website that has to keep up."
          intro="Foodieland hosts food-stall festivals with music, activations and talent. Every season brings new cities, dates, lineups and recap content, and the website is where fans find all of it and buy tickets."
        />
        <div className="ap-brief-list fl-needs">
          <div>
            <b>1</b>
            <p>
              <strong>Announce the next event</strong>City, venue and dates front and centre, with a clear path to tickets.
            </p>
          </div>
          <div>
            <b>2</b>
            <p>
              <strong>Help fans explore</strong>Schedule, activations and talent, one click from the homepage.
            </p>
          </div>
          <div>
            <b>3</b>
            <p>
              <strong>Keep the energy of past seasons</strong>Recap video, social posts and the performers’ playlist.
            </p>
          </div>
          <div>
            <b>4</b>
            <p>
              <strong>Change often, without breaking</strong>Updates every season, so editing must be quick and safe.
            </p>
          </div>
        </div>
      </section>

      {/* 02 Problem */}
      <section className="ap-section ap-dark page-pad">
        <SectionHead no="02" label="The problem" title="WordPress made" accent="every change a project." />
        <div className="ap-ba">
          <div className="ap-before">
            <span className="ap-ba-label">Before · WordPress</span>
            <div className="ap-tools">
              <span>Events hard to add and keep up to date</span>
              <span>New UI meant working around theme limits</span>
              <span>Sections and CSS rebuilt for each update</span>
            </div>
            <p>Every new season or design update turned into custom work inside the theme.</p>
          </div>
          <div className="ap-arrow" aria-hidden="true">
            <ArrowRight size={28} />
          </div>
          <div className="ap-after">
            <span className="ap-ba-label">After · Next.js</span>
            <div className="ap-one">
              <strong>Data in, page out</strong>
              <small>Event data · Reusable sections · Shared styles</small>
            </div>
            <p>The design is built once as components. Updates change the data, not the layout or CSS.</p>
          </div>
        </div>
      </section>

      {/* 03 Approach */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead
          no="03"
          label="The approach"
          title="Separate the content"
          accent="from the components."
          intro="Event details live in one data file. Components read that data and render it in the client’s design. Try it: change the event below and watch the hero update."
        />
        <EventEditor />
        <p className="ap-caption">Interactive demo with the live Phoenix event and two sample events.</p>
      </section>

      {/* 04 Components */}
      <section className="ap-section page-pad">
        <SectionHead
          no="04"
          label="Component system"
          title="The homepage,"
          accent="as reusable building blocks."
          intro="Each section of the client’s design became a component with clear inputs. Seasonal content changes what goes in, not how it’s built."
        />
        <div className="fl-components">
          {COMPONENTS.map(([Icon, name, text, data]) => (
            <article key={name}>
              <span>
                <Icon size={18} />
              </span>
              <code>&lt;{name} /&gt;</code>
              <p>{text}</p>
              <small>
                data: <b>{data}</b>
              </small>
            </article>
          ))}
        </div>
        <p className="ap-caption">Component names are simplified for this case study.</p>
      </section>

      {/* 05 Decisions */}
      <section className="ap-section ap-tint page-pad">
        <SectionHead no="05" label="Key decisions" title="Built for the" accent="next season, not just this one." />
        <Decisions
          items={[
            [
              "Keep event content in one place",
              "City, venue, dates, headline and ticket links sit in a single data file. Updating an event is a small, reviewable code change instead of editing several pages.",
              "Content edits still need a developer and a deploy. A CMS or admin panel could hand this to the client’s team later.",
            ],
            [
              "Every section is a reusable component",
              "The hero, explore cards, recap, social wall and playlist are components with props, so new content drops into an existing, tested layout.",
              "Generalising each section took more time up front than building a one-off page.",
            ],
            [
              "Brand styles defined once",
              "The yellow, black and orange palette, type and spacing live in shared styles, so new content can’t drift from the client’s design.",
              "One-off visual tweaks now need a new variant instead of a quick CSS override.",
            ],
            [
              "Embeds treated as swappable content",
              "The recap video, social posts and Spotify playlist are inputs to their components, so they change each season without touching layout.",
              "Third-party embeds add weight to the page, so they need watching for performance.",
            ],
          ]}
        />
      </section>

      {/* 06 Design to code */}
      <section className="ap-section page-pad">
        <SectionHead
          no="06"
          label="Design to code"
          title="Faithful to the client’s design,"
          accent="responsive by default."
          intro="The visual design came from the client. My job was to build it accurately, keep it consistent across screen sizes and make it easy to extend."
        />
        <div className="fl-tokens">
          {[
            ["#0B0B0B", "Black", "Nav, explore band"],
            ["#FFD23F", "Festival yellow", "Titles, buttons, backgrounds"],
            ["#FF7A1A", "Orange", "Playlist and feature bands"],
            ["#FFFFFF", "White", "Cards and content"],
          ].map(([hex, name, use]) => (
            <div key={hex}>
              <i style={{ background: hex }} />
              <b>{name}</b>
              <small>
                {hex} · {use}
              </small>
            </div>
          ))}
        </div>
      </section>

      <Outcome
        no="07"
        lead="Foodieland now runs on Next.js. The client’s design is built as reusable components, and new events or seasonal content no longer need new sections or new CSS: the team updates the data and the site follows."
        quote="The best handoff from design to code is one where the next update is boring: change the data, ship, done."
        measures={[
          "Core Web Vitals on mobile, especially with the video and Spotify embeds.",
          "Lazy-loading the embeds until a visitor scrolls to them.",
          "Moving event data into a CMS or admin panel so non-developers can update it.",
          "Time taken to publish a new event, before and after the rebuild.",
        ]}
      />
    </>
  );
}
