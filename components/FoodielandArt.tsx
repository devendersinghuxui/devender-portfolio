import "./foodieland-art.css";

/*
 * Foodieland cover art: the event website (black nav, event hero, "Explore" cards) next to the
 * data file that drives it. Shows the core idea of the rebuild: a new event is a data entry, not new markup.
 * Illustrative reconstruction, sized in em off a container-query font size (same approach as AllayPayArt).
 */
export default function FoodielandArt({ variant = "card" }: { variant?: "card" | "cover" }) {
  return (
    <div className={`fl-art fl-art-${variant}`} aria-hidden="true">
      <div className="fl-stage">
        <div className="fl-site">
          <div className="fl-nav">
            <b>
              FOODIE<span>LAND</span>
            </b>
            <i>Locations</i>
            <i>Schedule</i>
            <i>Activations</i>
            <i>Talent</i>
            <em>Get tickets</em>
          </div>
          <div className="fl-hero">
            <strong>SEE YOU IN 2027</strong>
            <small>Phoenix, AZ · Arizona State Fairgrounds</small>
            <small>March 19–21, 2027</small>
          </div>
          <div className="fl-explore">
            <span className="fl-explore-title">EXPLORE FOODIELAND</span>
            <div className="fl-cards">
              {["Schedule", "Activations", "Talents"].map((t, i) => (
                <div key={t}>
                  <i className={`fl-ph fl-ph-${i}`} />
                  <div>
                    <b>{t}</b>
                    <em>Learn more</em>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="fl-code">
          <div className="fl-code-bar">
            <i />
            <i />
            <i />
            <span>data/events.ts</span>
          </div>
          <pre>
            <span className="k">export const</span> <span className="v">nextEvent</span> = {"{"}
            {"\n"}  city: <span className="s">&quot;Phoenix, AZ&quot;</span>,
            {"\n"}  venue: <span className="s">&quot;Arizona State Fairgrounds&quot;</span>,
            {"\n"}  dates: <span className="s">&quot;March 19–21, 2027&quot;</span>,
            {"\n"}  headline: <span className="s">&quot;See you in 2027&quot;</span>,
            {"\n"}  tickets: <span className="s">&quot;/tickets&quot;</span>,
            {"\n"}{"}"};
          </pre>
          <div className="fl-code-foot">
            <span className="fl-dot" /> Renders &lt;EventHero /&gt;
          </div>
        </div>

        <span className="fl-chip fl-chip-a">WordPress → Next.js</span>
        <span className="fl-chip fl-chip-b">New event = 1 data edit</span>
      </div>
    </div>
  );
}
