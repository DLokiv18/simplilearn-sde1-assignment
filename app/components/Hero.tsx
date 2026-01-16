import RSVPForm from "./RSVPForm";
import "../styles/hero.css"
export default function Hero() {
  return (
    <section className="Main">
      <div className="hero-content">

        {/* Logo */}
        <div className="Logo">
          <img src="/images/Logo.png" alt="Simplilearn Logo" />
        </div>

        {/* Invite Only */}
        <div className="invite-badge">
          Invite-Only 
        </div>
        <div className="Content">
               <img src="/images/Content.png" alt="" />
        </div>

        {/* Heading */}
        <h1 className="Text">
          The Skills That Matter Next:
          <br />
          <span>Preparing Your Workforce
          <br />
         & Leaders for the AI Era </span>
        </h1>
        <div className="Lastbefore">
            <img src="/images/Lastbefore.png" alt="" />

        </div>
        <div className="Last">
            <img src="/images/Last.png" alt=""/>
        </div>

        

        
       
      </div>
    </section>
  );
}