import React, { useState } from 'react';
import './style.scss';
import StudentInformation from '../StudentInformation';
import AcademicInformation from '../AcademicInformation';
import GuardianInformation from '../GuardianInformation';
import AddressInformation from '../AddressInformation';
import FeeAndDocuments from '../FeeAndDocuments';
import ReviewAndSubmit from '../ReviewAndSubmit';
import SuccessPage from '../SuccessPage';

const Admissions = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  const handleNext = (stepData) => {
    setFormData(prev => ({
      ...prev,
      ...stepData
    }));
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevious = (stepData) => {
    setFormData(prev => ({
      ...prev,
      ...stepData
    }));
    setCurrentStep(prev => prev - 1);
  };

  const handleNewApplication = () => {
    setCurrentStep(1);
    setFormData({});
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StudentInformation
            initialValues={formData}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <AcademicInformation
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return (
          <GuardianInformation
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 4:
        return (
          <AddressInformation
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 5:
        return (
          <FeeAndDocuments
            initialValues={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 6:
        return (
          <ReviewAndSubmit
            formData={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onNewApplication={handleNewApplication}
          />
        );
      case 7:
        return (
          <SuccessPage
            admissionData={formData}
            onNewApplication={handleNewApplication}
          />
        );
      default:
        return (
          <StudentInformation
            initialValues={formData}
            onNext={handleNext}
          />
        );
    }
  };

  return (
    <div className="admissions">
      {renderCurrentStep()}
    </div>
  );
};

export default Admissions;

// import React from 'react'

// export default function Admission() {
//   return (
//     <div>
//       Admission
//     </div>
//   )
// }
