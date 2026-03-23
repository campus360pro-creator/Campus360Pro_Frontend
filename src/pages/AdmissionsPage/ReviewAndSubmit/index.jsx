import React, { useState } from 'react';
import './style.scss';
import SuccessPage from '../SuccessPage';
import { Stepper } from '../../../components/AdmissionsComponents';

const ReviewAndSubmit = ({ 
  formData = {}, 
  onPrevious, 
  onSubmit,
  onNewApplication
}) => {
  const [activeTab, setActiveTab] = useState('Student');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleTermsChange = (e) => {
    setTermsAccepted(e.target.checked);
  };

  const handlePrevious = () => {
    if (onPrevious) {
      onPrevious();
    }
  };


  const handleSubmit = () => {
    if (!termsAccepted) {
      alert('Please accept the terms and conditions to proceed.');
      return;
    }
    
    // Show success page
    setIsSubmitted(true);
    
    if (onSubmit) {
      onSubmit();
    }
  };

  const renderStudentInfo = () => (
    <div className="review-submit__content-grid">
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Full Name:</span>
          <span className="review-submit__info-value">{formData.fullName || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Date of Birth:</span>
          <span className="review-submit__info-value">{formData.dateOfBirth || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Religion:</span>
          <span className="review-submit__info-value">{formData.religion || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Previous School:</span>
          <span className="review-submit__info-value">{formData.previousSchool || 'Not provided'}</span>
        </div>
      </div>
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Gender:</span>
          <span className="review-submit__info-value">{formData.gender || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Blood Group:</span>
          <span className="review-submit__info-value">{formData.bloodGroup || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Nationality:</span>
          <span className="review-submit__info-value">{formData.nationality || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Academic Year:</span>
          <span className="review-submit__info-value">{formData.academicYear || 'Not provided'}</span>
        </div>
      </div>
    </div>
  );

  const renderAcademicInfo = () => (
    <div className="review-submit__content-grid">
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Class Applied For:</span>
          <span className="review-submit__info-value">{formData.classAppliedFor || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Medium:</span>
          <span className="review-submit__info-value">{formData.mediumOfInstruction || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Previous Grade:</span>
          <span className="review-submit__info-value">{formData.previousSchoolGrade || 'Not provided'}</span>
        </div>
      </div>
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Section Preference:</span>
          <span className="review-submit__info-value">{formData.sectionPreference || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Previous Class:</span>
          <span className="review-submit__info-value">{formData.previousClass || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">TC Number:</span>
          <span className="review-submit__info-value">{formData.transferCertificateNumber || 'Not provided'}</span>
        </div>
      </div>
    </div>
  );

  const renderGuardianInfo = () => (
    <div className="review-submit__content-grid">
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Father's Name:</span>
          <span className="review-submit__info-value">{formData.fathersName || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Father's Email:</span>
          <span className="review-submit__info-value">{formData.fathersEmail || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Mother's Phone:</span>
          <span className="review-submit__info-value">{formData.mothersPhone || 'Not provided'}</span>
        </div>
      </div>
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Father's Phone:</span>
          <span className="review-submit__info-value">{formData.fathersPhone || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Mother's Name:</span>
          <span className="review-submit__info-value">{formData.mothersName || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Emergency Contact:</span>
          <span className="review-submit__info-value">{formData.emergencyName || 'Not provided'}</span>
        </div>
      </div>
    </div>
  );

  const renderAddressInfo = () => (
    <div className="review-submit__content-grid">
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Present Address:</span>
          <span className="review-submit__info-value">{formData.presentAddress || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">State:</span>
          <span className="review-submit__info-value">{formData.presentState || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Transport Required:</span>
          <span className="review-submit__info-value">{formData.transportRequired || 'Not provided'}</span>
        </div>
      </div>
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">City:</span>
          <span className="review-submit__info-value">{formData.presentCity || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">PIN Code:</span>
          <span className="review-submit__info-value">{formData.presentPincode || 'Not provided'}</span>
        </div>
      </div>
    </div>
  );

  const renderFeeDocsInfo = () => (
    <div className="review-submit__content-grid">
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Fee Plan:</span>
          <span className="review-submit__info-value">{formData.feePlan || 'Not provided'}</span>
        </div>
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Payment Method:</span>
          <span className="review-submit__info-value">{formData.paymentMethod || 'Not provided'}</span>
        </div>
      </div>
      <div className="review-submit__content-column">
        <div className="review-submit__info-item">
          <span className="review-submit__info-label">Total Amount:</span>
          <span className="review-submit__info-value">₹{formData.totalAmount || 'Not provided'}</span>
        </div>
      </div>
    </div>
  );

  const renderActiveContent = () => {
    switch (activeTab) {
      case 'Student':
        return renderStudentInfo();
      case 'Academic':
        return renderAcademicInfo();
      case 'Guardian':
        return renderGuardianInfo();
      case 'Address':
        return renderAddressInfo();
      case 'Fee & Docs':
        return renderFeeDocsInfo();
      default:
        return renderStudentInfo();
    }
  };

  // Show success page if submitted
  if (isSubmitted) {
    // Generate admission number based on current date and time
    const now = new Date();
    const admissionNumber = `ADM${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
    
    return (
      <SuccessPage 
        admissionData={{
          admissionNumber: admissionNumber,
          studentName: formData.fullName || 'Not provided',
          classApplied: formData.classAppliedFor || 'Not provided',
          applicationDate: now.toLocaleDateString('en-GB'),
          status: 'Under Review',
          // Additional details from form data
          studentDetails: {
            fullName: formData.fullName || 'Not provided',
            dateOfBirth: formData.dateOfBirth || 'Not provided',
            gender: formData.gender || 'Not provided',
            bloodGroup: formData.bloodGroup || 'Not provided',
            nationality: formData.nationality || 'Not provided',
            academicYear: formData.academicYear || 'Not provided'
          },
          academicDetails: {
            classAppliedFor: formData.classAppliedFor || 'Not provided',
            sectionPreference: formData.sectionPreference || 'Not provided',
            mediumOfInstruction: formData.mediumOfInstruction || 'Not provided',
            previousClass: formData.previousClass || 'Not provided'
          },
          guardianDetails: {
            fathersName: formData.fathersName || 'Not provided',
            fathersPhone: formData.fathersPhone || 'Not provided',
            mothersName: formData.mothersName || 'Not provided',
            mothersPhone: formData.mothersPhone || 'Not provided'
          },
          addressDetails: {
            presentAddress: formData.presentAddress || 'Not provided',
            city: formData.presentCity || 'Not provided',
            state: formData.presentState || 'Not provided',
            pincode: formData.presentPincode || 'Not provided'
          },
          feeDetails: {
            feePlan: formData.feePlan || 'Not provided',
            paymentMethod: formData.paymentMethod || 'Not provided',
            totalAmount: formData.totalAmount || 'Not provided',
            initialPayment: formData.initialPaymentAmount || 'Not provided',
            applyDiscount: formData.applyDiscount || false,
            discountType: formData.discountType || 'Not provided',
            discountValue: formData.discountValue || 'Not provided'
          }
        }}
        onDownloadReceipt={() => {}}
        onPrint={() => window.print()}
        onNewApplication={onNewApplication}
      />
    );
  }

  return (
    <div className="review-submit">
      <Stepper currentStep={6} />

      <div className="review-submit__card">
        <div className="review-submit__card-header">
          <div className="review-submit__card-title">
            <span className="review-submit__card-icon">✅</span>
            <h2>Review & Submit</h2>
          </div>
        </div>
        
        <div className="review-submit__content">
          <div className="review-submit__alert">
            <span className="review-submit__alert-icon">⚠️</span>
            <span className="review-submit__alert-text">
              Please review all information carefully before submitting. Once submitted, changes will require approval.
            </span>
          </div>

          <div className="review-submit__tabs">
            <button 
              className={`review-submit__tab ${activeTab === 'Student' ? 'review-submit__tab--active' : ''}`}
              onClick={() => handleTabChange('Student')}
            >
              Student
            </button>
            <button 
              className={`review-submit__tab ${activeTab === 'Academic' ? 'review-submit__tab--active' : ''}`}
              onClick={() => handleTabChange('Academic')}
            >
              Academic
            </button>
            <button 
              className={`review-submit__tab ${activeTab === 'Guardian' ? 'review-submit__tab--active' : ''}`}
              onClick={() => handleTabChange('Guardian')}
            >
              Guardian
            </button>
            <button 
              className={`review-submit__tab ${activeTab === 'Address' ? 'review-submit__tab--active' : ''}`}
              onClick={() => handleTabChange('Address')}
            >
              Address
            </button>
            <button 
              className={`review-submit__tab ${activeTab === 'Fee & Docs' ? 'review-submit__tab--active' : ''}`}
              onClick={() => handleTabChange('Fee & Docs')}
            >
              Fee & Docs
            </button>
          </div>

          <div className="review-submit__content-area">
            {renderActiveContent()}
          </div>

          <div className="review-submit__terms">
            <input
              type="checkbox"
              id="termsAccepted"
              checked={termsAccepted}
              onChange={handleTermsChange}
              className="review-submit__checkbox"
            />
            <label htmlFor="termsAccepted" className="review-submit__checkbox-label">
              I accept the terms and conditions and confirm that all information provided is accurate.
            </label>
          </div>
        </div>

        <div className="review-submit__actions">
          <button 
            type="button" 
            className="review-submit__btn review-submit__btn--outline"
            onClick={handlePrevious}
          >
            ← Previous
          </button>
          <button 
            type="button" 
            className="review-submit__btn review-submit__btn--primary"
            onClick={handleSubmit}
          >
            Submit Application →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewAndSubmit;
