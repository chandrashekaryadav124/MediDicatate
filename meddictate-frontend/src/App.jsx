import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transcription from "./pages/Transcription";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transcription" element={<Transcription />} />
      </Routes>
    </BrowserRouter>
  );
}
