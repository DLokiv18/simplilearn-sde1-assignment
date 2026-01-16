import RSVPForm from "./RSVPForm";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-overlay" />

      <div className="footer-content">

        {/* Top CTA */}
        <div className="footer-cta">
          <p className="footer-limited">Space is limited.</p>
          <RSVPForm />
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="footer-logo">
            simplilearn
          </div>

          <div className="footer-copy">
            © 2009–2025 · Simplilearn Solutions. All Rights Reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}

