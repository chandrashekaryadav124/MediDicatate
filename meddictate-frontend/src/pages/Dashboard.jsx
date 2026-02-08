import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Dashboard() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Topbar title="Hospital Dashboard" />

        <div className="cards">
          <div className="card">🩺 Live Dictations</div>
          <div className="card">📄 Prescriptions Generated</div>
          <div className="card">⏱ Time Saved</div>
        </div>
      </div>
    </div>
  );
}
