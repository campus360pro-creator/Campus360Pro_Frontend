import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

function createAdmissionNumber() {
  const now = new Date();
  return `ADM${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
}

export default function SuccessPage({ admissionData = {}, onNewApplication }) {
  const admissionNumber = admissionData.admissionNumber || createAdmissionNumber();
  const studentName = admissionData.fullName || "Not provided";
  const classApplied = admissionData.classAppliedFor || "Not provided";
  const applicationDate = new Date().toLocaleDateString("en-GB");
  const status = "Under Review";
  const paidAmount = admissionData.totalAmount || admissionData.initialPaymentAmount || "0";

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={7} />
      <div className="admission-card admission-card--success">
        <div className="success-icon">✓</div>
        <h2 className="admission-card__title">Admission Application Submitted Successfully!</h2>

        <div className="success-grid">
          <div>
            <span>Admission Number</span>
            <strong>{admissionNumber}</strong>
          </div>
          <div>
            <span>Student Name</span>
            <strong>{studentName}</strong>
          </div>
          <div>
            <span>Class Applied</span>
            <strong>{classApplied}</strong>
          </div>
          <div>
            <span>Application Date</span>
            <strong>{applicationDate}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>{status}</strong>
          </div>
          <div>
            <span>Amount Paid</span>
            <strong>Rs {paidAmount}</strong>
          </div>
        </div>

        <p className="admission-note">
          Your application is under review. You will be contacted within 3-5 business days regarding the admission status.
        </p>

        <div className="admission-actions">
          <Button variant="outlined" colorType="primary" onClick={() => window.print()}>
            Print
          </Button>
          <Button colorType="primary" onClick={onNewApplication}>
            New Application
          </Button>
        </div>
      </div>
    </div>
  );
}
