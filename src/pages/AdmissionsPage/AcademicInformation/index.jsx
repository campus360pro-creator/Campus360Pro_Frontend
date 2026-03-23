import React, { useState } from 'react';
import './style.scss';
import { Stepper, FormField, Select, Button } from '../../../components/AdmissionsComponents';

const AcademicInformation = ({ initialValues = {}, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    classAppliedFor: initialValues.classAppliedFor || '',
    sectionPreference: initialValues.sectionPreference || '',
    mediumOfInstruction: initialValues.mediumOfInstruction || '',
    previousClass: initialValues.previousClass || '',
    previousSchoolGrade: initialValues.previousSchoolGrade || '',
    transferCertificateNumber: initialValues.transferCertificateNumber || ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validation functions
  const validateField = (fieldName, value) => {
    let error = '';
    
    switch (fieldName) {
      case 'classAppliedFor':
        if (!value) {
          error = 'Class applied for is required';
        }
        break;
      case 'previousSchoolGrade':
        if (value && isNaN(parseFloat(value))) {
          error = 'Please enter a valid grade or percentage';
        }
        break;
      default:
        break;
    }
    
    return error;
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    
    // Required fields validation
    if (!formData.classAppliedFor.trim()) {
      newErrors.classAppliedFor = 'Class applied for is required';
      isValid = false;
    }
    
    // Additional validations
    if (formData.previousSchoolGrade && isNaN(parseFloat(formData.previousSchoolGrade))) {
      newErrors.previousSchoolGrade = 'Please enter a valid grade or percentage';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validate field on blur
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleNext = () => {
    if (validateForm()) {
      if (onNext) {
        onNext(formData);
      }
    } else {
      // Mark all fields as touched to show errors
      const allTouched = {};
      Object.keys(formData).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
    }
  };

  const handlePrevious = () => {
    if (onPrevious) {
      onPrevious(formData);
    }
  };


  return (
    <div className="academic-information">
      <Stepper currentStep={2} />

      <div className="form-card">
        <div className="card-header">
          <div className="card-title">
            <h2>Academic Information</h2>
          </div>
        </div>
        
        <div className="form-content">
          <div className="form-columns">
            <div className="form-column form-column--left">
              <Select
                id="classAppliedFor"
                name="classAppliedFor"
                label="Class Applied For"
                value={formData.classAppliedFor}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                error={errors.classAppliedFor}
                touched={touched.classAppliedFor}
                options={[
                  { value: '', label: 'Select class' },
                  { value: 'Nursery', label: 'Nursery' },
                  { value: 'LKG', label: 'LKG' },
                  { value: 'UKG', label: 'UKG' },
                  { value: '1st', label: '1st' },
                  { value: '2nd', label: '2nd' },
                  { value: '3rd', label: '3rd' },
                  { value: '4th', label: '4th' },
                  { value: '5th', label: '5th' },
                  { value: '6th', label: '6th' },
                  { value: '7th', label: '7th' },
                  { value: '8th', label: '8th' },
                  { value: '9th', label: '9th' },
                  { value: '10th', label: '10th' }
                ]}
              />

              <Select
                id="mediumOfInstruction"
                name="mediumOfInstruction"
                label="Medium of Instruction"
                value={formData.mediumOfInstruction}
                onChange={handleInputChange}
                onBlur={handleBlur}
                options={[
                  { value: '', label: 'Select medium' },
                  { value: 'English', label: 'English' },
                  { value: 'Hindi', label: 'Hindi' },
                  { value: 'Telugu', label: 'Telugu' },
                  { value: 'Tamil', label: 'Tamil' },
                  { value: 'Kannada', label: 'Kannada' }
                ]}
              />

              <FormField
                id="previousSchoolGrade"
                name="previousSchoolGrade"
                label="Previous School Final Grade/Percentage"
                value={formData.previousSchoolGrade}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="Enter grade or percentage"
                error={errors.previousSchoolGrade}
                touched={touched.previousSchoolGrade}
              />
            </div>

            <div className="form-column form-column--right">
              <Select
                id="sectionPreference"
                name="sectionPreference"
                label="Section Preference"
                value={formData.sectionPreference}
                onChange={handleInputChange}
                onBlur={handleBlur}
                options={[
                  { value: '', label: 'Select section' },
                  { value: 'Section A', label: 'Section A' },
                  { value: 'Section B', label: 'Section B' },
                  { value: 'Section C', label: 'Section C' }
                ]}
              />

              <FormField
                id="previousClass"
                name="previousClass"
                label="Previous Class/Grade"
                value={formData.previousClass}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="Enter previous class/grade"
              />

              <FormField
                id="transferCertificateNumber"
                name="transferCertificateNumber"
                label="Transfer Certificate Number"
                value={formData.transferCertificateNumber}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="Enter transfer certificate number"
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button variant="outline" onClick={handlePrevious}>
            ← Previous
          </Button>
          <Button variant="primary" onClick={handleNext}>
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AcademicInformation;
