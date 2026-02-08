import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import LiveRecorder from "../components/LiveRecorder";
import PrescriptionCard from "../components/PrescriptionCard";

export default function Transcription() {
  const [text, setText] = useState("");

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Topbar title="Live Medical Dictation" />

        {/* Pass setter */}
        <LiveRecorder setText={setText} />

        {/* Prescription UI */}
        <PrescriptionCard text={text} />
      </div>
    </div>
  );
}
