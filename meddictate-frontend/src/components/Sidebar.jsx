import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>MediDictate</h2>
      <Link to="/">Dashboard</Link>
      <Link to="/transcription">Live Dictation</Link>
    </div>
  );
}
