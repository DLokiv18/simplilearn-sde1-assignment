import "../styles/agenda.css";

export default function Agenda() {
  return (
    <section className="agenda-section">
      <div className="agenda-container">

        <h2 className="agenda-title">Event Agenda</h2>

        <div className="agenda-cards">

          {/* Card 1 */}
          <div className="agenda-card">
            <h3 className="agenda-card-title">Welcome & Opening</h3>
            <p className="agenda-speaker">
              Sudipto Mitra, CRO Simplilearn
            </p>
            <p className="agenda-text">
              Why capability-building is now a board-level issue and
              what’s changing in the workforce landscape.
            </p>
          </div>

          {/* Card 2 */}
          <div className="agenda-card">
            <h3 className="agenda-card-title">
              Keynote:
              <br />
              What Enterprise Leaders
              <br />
              Are Seeing on the Ground
            </h3>
            <p className="agenda-speaker">
              Rob Lauber, Former CLO McDonald’s
            </p>
            <p className="agenda-text">
              A grounded view of how AI and AI agents are reshaping
              work, workflows, and leadership across industries.
            </p>
          </div>

          {/* Card 3 */}
          <div className="agenda-card">
            <h3 className="agenda-card-title">
              Lunch & Executive
              <br />
              Conversation
            </h3>
            <p className="agenda-speaker">
              Industry Experts Invited
            </p>
            <p className="agenda-text">
              What large enterprise talent ecosystems are learning
              about capability-building at scale.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
