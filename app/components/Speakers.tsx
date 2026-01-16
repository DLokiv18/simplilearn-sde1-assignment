import "../styles/Speakers.css";
export default function Speakers() {
  return (
    <section className="speakers-section">
        <h2 className="speakers-title" id="Main_title">Featured Speakers</h2>
      <div className="speakers-container">


        {/* Speaker 1 */}
        <div className="speaker">
          <img className="image_speaker" src="/images/First.png" alt="" />
          <div className="speaker-content">
            <h3 className="speaker-name">Rob Lauber</h3>
            <p className="speaker-text">
              Rob Lauber is a global workforce and capability-building
              leader with over 25 years of experience helping
              organizations prepare leaders and frontline teams for
              change. Most recently, he served as SVP and Chief Learning
              Officer at McDonald’s, leading learning and development
              across 37,000+ restaurants worldwide. His perspective is
              especially relevant as organizations rethink leadership
              and capability models in the age of AI.
            </p>
          </div>
        </div>

        {/* Speaker 2 */}
        <div className="speaker">
          <img className="image_speaker" src="/images/Second.png" alt="" />
          <div className="speaker-content">
            <h3 className="speaker-name">Krishna Kumar</h3>
            <p className="speaker-text">
              Krishna Kumar is the Founder and CEO of Simplilearn,
              working closely with enterprises navigating workforce
              transformation driven by AI and digital change. At the
              center of the learning and skills ecosystem, he brings a
              unique perspective on how roles, leadership expectations,
              and capabilities are evolving across industries.
            </p>
          </div>
        </div>

        {/* Speaker 3 */}
        <div className="speaker">
          <img className="image_speaker" src="/images/Third.png" alt="" />
          <div className="speaker-content">
            <h3 className="speaker-name">Sudipto Mitra</h3>
            <p className="speaker-text">
              Sudipto Mitra is a senior transformation and growth leader
              with over 20 years of experience helping enterprises
              navigate large-scale change across technology,
              operations, and talent. He previously held leadership
              roles at Accenture, IBM Consulting, and WorkFusion.
            </p>
          </div>
        </div>

        {/* Bottom Info Box */}
        <div className="speakers-extra">
          <h4>Additional Expert Perspectives</h4>
          <p>
            Invited experts from leading consulting and enterprise
            learning organizations will contribute short perspectives,
            offering insight into how large organizations are evolving
            skills and leadership models in the AI era.
          </p>
        </div>

      </div>
    </section>
  );
}
