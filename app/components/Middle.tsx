import RSVPForm from "./RSVPForm";
import "../styles/middle.css"
export default function Middle(){
    return(
             
    <section className="insights-section">
      <div className="insights-container">

        {/* RSVP form */}
        <div className="insights-form">
          <RSVPForm />
        </div>

        {/* Content */}
        <div className="insights-content">
          <p className="insights-text">
            AI is accelerating change across every operational layer.
            Roles are shifting. Leadership models are collapsing and
            reforming. Frontline and mid-level managers will soon
            lead teams of people and intelligent agents.
          </p>
           
          <p className="insights-text">
            But even the most advanced enterprises are asking the
            same question:
          </p>
          </div>
          
          <div className="insights-heading">
           <h2 className="Text5"> Which capabilities will matter most,<br />
            and how do we build them at scale?
          </h2>
          </div>
          
          <div className="insights1-text">
            <p className="Lasttext">This invite-only roundtable gathers CHROs, CLOs, and
            enterprise workforce leaders for a candid, senior-level
            discussion on what’s coming next.
          </p>
        </div>

      </div>
 </section>
    );
}