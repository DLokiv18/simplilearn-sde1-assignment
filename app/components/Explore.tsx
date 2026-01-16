import "../styles/Explore.css"
export default function Explore() {
  return (
    <section className="bg-gray-100 py-20" id="Main_section_1">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-black" id="Big_text">
          What We’ll Explore
        </h2>
        <p className="Middle_text">The Critical shifts every enterprise must plan for:</p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 id="Main_logo" className="font-semibold mb-2"><img src="/images/Time.png" alt="" />Skills Decay</h3>
            <p className="text-gray-600 text-sm">
              Skills now decay every 2–3 years, especially technical skills.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 id="Main_logo" className="font-semibold mb-2"><img src="/images/Tree.png" alt="" />Manager Role Shift</h3>
            <p className="text-gray-600 text-sm">
              Managers must orchestrate people + AI agents effectively.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 id="Main_logo" className="font-semibold mb-2"><img src="/images/Analyse.png" alt="" />Leaders + AI Co-Pilots</h3>
            <p className="text-gray-600 text-sm">
              Leadership now requires sensemaking and systems thinking.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 id="Main_logo" className="font-semibold mb-2"><img src="/images/Verify.png" alt="" />Frontline Capability</h3>
            <p className="text-gray-600 text-sm">
              Frontline performance increasingly depends on digital fluency.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 id="Main_logo" className="font-semibold mb-2"><img src="/images/Lap.png" alt="" />Core Human Capabilities</h3>
            <p className="text-gray-600 text-sm">
              Analytical reasoning and scenario planning matter more than ever.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 id="Main_logo" className="font-semibold mb-2"><img src="/images/Rocket.png" alt="" />Winning Organizations</h3>
            <p className="text-gray-600 text-sm">
              Organizations that predict skills demand will outperform others.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}