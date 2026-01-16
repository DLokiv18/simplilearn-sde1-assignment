import { submitRSVP } from "../actions/submit-rsvp";
import "../styles/form.css"
export default function RSVPForm() {
  return (
    <form action={submitRSVP} className="Main-form">
      <input
        type="email"
        name="email"
        placeholder="Enter your work email to confirm your attendence"
        className="inputtype"
        required
      />

      <button
        type="submit"
        className="button_type"
      >
        RSVP Now
      </button>
    </form>
  );
}
