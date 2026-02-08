export default function PrescriptionCard({ text }) {
  return (
    <div className="prescription-card">
      <div className="prescription-header">
        <h2>🏥 City Care Hospital</h2>
        <p>AI-Generated Medical Prescription</p>
      </div>

      <div className="prescription-info">
        <p><strong>Doctor:</strong> Dr. ABC (MD)</p>
        <p><strong>Department:</strong> General Medicine</p>
        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
      </div>

      <hr />

      <div className="prescription-body">
        <h3>Prescription</h3>
        <p>{text || "Waiting for dictation..."}</p>
      </div>

      <hr />

      <div className="prescription-footer">
        <p><strong>Signature:</strong> ______________________</p>
        <p><strong>Note:</strong> This prescription is generated using AI and reviewed by the doctor.</p>
      </div>
    </div>
  );
}
