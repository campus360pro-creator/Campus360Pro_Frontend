import { useState } from "react";
import usePageTitle from "../../hooks/usePageTitle";
import StudentInformation from "./components/StudentInformation";
import AcademicInformation from "./components/AcademicInformation";
import GuardianInformation from "./components/GuardianInformation";
import AddressInformation from "./components/AddressInformation";
import FeeAndDocuments from "./components/FeeAndDocuments";
import ReviewAndSubmit from "./components/ReviewAndSubmit";
import SuccessPage from "./components/SuccessPage";
import "./components/admissionsFlow.scss";
import "./styles.scss";

export default function Admissions() {
  usePageTitle("Admissions");

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  const handleNext = (stepData = {}) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setCurrentStep((prev) => Math.min(prev + 1, 7));
  };

  const handlePrevious = (stepData = {}) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleNewApplication = () => {
    setCurrentStep(1);
    setFormData({});
  };

  switch (currentStep) {
    case 1:
      return (
        <div className="admissions-page">
          <StudentInformation initialValues={formData} onNext={handleNext} />
        </div>
      );
    case 2:
      return (
        <div className="admissions-page">
          <AcademicInformation
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </div>
      );
    case 3:
      return (
        <div className="admissions-page">
          <GuardianInformation
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </div>
      );
    case 4:
      return (
        <div className="admissions-page">
          <AddressInformation
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </div>
      );
    case 5:
      return (
        <div className="admissions-page">
          <FeeAndDocuments
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </div>
      );
    case 6:
      return (
        <div className="admissions-page">
          <ReviewAndSubmit
            formData={formData}
            onPrevious={() => handlePrevious(formData)}
            onSubmit={() => handleNext({ submittedAt: new Date().toISOString() })}
          />
        </div>
      );
    case 7:
      return (
        <div className="admissions-page">
          <SuccessPage admissionData={formData} onNewApplication={handleNewApplication} />
        </div>
      );
    default:
      return (
        <div className="admissions-page">
          <StudentInformation initialValues={formData} onNext={handleNext} />
        </div>
      );
  }
}