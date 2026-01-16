import RSVPForm from "./RSVPForm";
import "../styles/last.css";

export default function Last() {
  return (
    <section className="last-section">
      <div className="last-container">

        {/* LEFT CONTENT */}
        <div className="last-left">
          <h2 className="last-title">
            Go behind the curtain with real
            <br />
            examples and high-scale insights
          </h2>

          <p className="last-subtitle">
            You’ll walk away with:
          </p>

          <ul className="last-list">
            <li>
              A clear view of the leadership & workforce capabilities
              that will matter most over the next 24–36 months.
            </li>
            <li>
              Insights from high-scale operating environments including
              the former CLO of McDonald’s on what truly scales and what
              breaks under pressure.
            </li>
            <li>
              Signals for where capability gaps may already be forming
              in your organization.
            </li>
            <li>
              Peer-validated perspectives from leaders running workforce,
              talent, and transformation ecosystems at scale.
            </li>
            <li>
              Actionable insights you can take straight into your next
              exec meeting.
            </li>
          </ul>

          {/* RSVP FORM */}
          
            <RSVPForm />
          
        </div>

        {/* RIGHT IMAGE */}
        <div className="last-right">
          <img
            src="/images/Chess.png"
            alt="High-scale strategy insights"
          />
        </div>

      </div>
    </section>
  );
}
