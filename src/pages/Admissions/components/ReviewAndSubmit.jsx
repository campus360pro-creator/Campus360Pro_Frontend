import { useState } from "react";
import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

const tabs = ["Student", "Academic", "Guardian", "Address", "Fee & Docs"];

function InfoRow({ label, value }) {
  return (
    <div className="review-info-row">
      <span>{label}</span>
      <strong>{value || "Not provided"}</strong>
    </div>
  );
}

export default function ReviewAndSubmit({ formData = {}, onPrevious, onSubmit }) {
  const [activeTab, setActiveTab] = useState("Student");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const tabContent = {
    Student: (
      <>
        <InfoRow label="Full Name" value={formData.fullName} />
        <InfoRow label="Date of Birth" value={formData.dateOfBirth} />
        <InfoRow label="Gender" value={formData.gender} />
        <InfoRow label="Blood Group" value={formData.bloodGroup} />
        <InfoRow label="Nationality" value={formData.nationality} />
      </>
    ),
    Academic: (
      <>
        <InfoRow label="Class Applied For" value={formData.classAppliedFor} />
        <InfoRow label="Section Preference" value={formData.sectionPreference} />
        <InfoRow label="Medium of Instruction" value={formData.mediumOfInstruction} />
      </>
    ),
    Guardian: (
      <>
        <InfoRow label="Father's Name" value={formData.fathersName} />
        <InfoRow label="Father's Phone" value={formData.fathersPhone} />
        <InfoRow label="Mother's Name" value={formData.mothersName} />
        <InfoRow label="Mother's Phone" value={formData.mothersPhone} />
      </>
    ),
    Address: (
      <>
        <InfoRow label="Present Address" value={formData.presentAddress} />
        <InfoRow label="City" value={formData.presentCity} />
        <InfoRow label="PIN Code" value={formData.presentPincode} />
        <InfoRow label="Transport Required" value={formData.transportRequired} />
      </>
    ),
    "Fee & Docs": (
      <>
        <InfoRow label="Fee Plan" value={formData.feePlan} />
        <InfoRow label="Payment Method" value={formData.paymentMethod} />
        <InfoRow label="Total Amount" value={formData.totalAmount ? `Rs ${formData.totalAmount}` : ""} />
      </>
    ),
  };

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={6} />
      <div className="admission-card">
        <h2 className="admission-card__title">Review & Submit</h2>
        <p className="admission-note">
          Please review all information carefully before submitting. Changes after submission require approval.
        </p>

        <div className="review-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={activeTab === tab ? "review-tabs__item review-tabs__item--active" : "review-tabs__item"}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="review-content">{tabContent[activeTab]}</div>

        <label className="admission-inline-check">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
          />
          I confirm all provided information is accurate.
        </label>

        <div className="admission-actions">
          <Button variant="outlined" colorType="primary" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button colorType="primary" onClick={() => termsAccepted && onSubmit?.()} disabled={!termsAccepted}>
            Submit Application →
          </Button>
        </div>
      </div>
    </div>
  );
}
