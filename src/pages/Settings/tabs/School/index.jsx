import React, { useState } from 'react';
import './style.scss';

const ACADEMIC_YEARS = [
  '2024-25',
  '2025-26',
  '2026-27',
  '2027-28',
  '2028-29'
];

const SchoolSettings = () => {
  const initialFormData = {
    schoolName: '',
    phone: '',
    email: '',
    website: '',
    address: '',
    academicYear: '',
    startDate: '',
    endDate: ''
  };

  const [formData, setFormData] = useState(initialFormData);

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  const validateField = (name, value, currentFormData = formData) => {
    let error = '';

    switch (name) {
      case 'address':
        if (!value.trim()) error = 'Address is required';
        break;
      case 'academicYear':
        if (!value) error = 'Please select an academic year';
        break;
      case 'startDate':
        if (!value) error = 'Start Date is required';
        break;
      case 'endDate':
        if (!value) error = 'End Date is required';
        else if (currentFormData.startDate && new Date(value) <= new Date(currentFormData.startDate)) {
          error = 'End Date must be after Start Date';
        }
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user types, or re-validate dependent fields
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    // Clear message on any change
    setMessage({ type: '', text: '' });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate all fields
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    // Special check for dependent date validation if not caught by individual checks
    if (formData.startDate && formData.endDate && !newErrors.endDate) {
      if (new Date(formData.endDate) <= new Date(formData.startDate)) {
        newErrors.endDate = 'End Date must be after Start Date';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setMessage({ type: 'error', text: 'Please correct the errors in the form.' });
      return;
    }

    // Success
    setMessage({ type: 'success', text: 'School settings saved successfully' });
    console.log('Form Data Submitted:', formData);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setMessage({ type: '', text: '' });
  };

  return (
    <div className="school-settings" >
      {/* Feedback Message */}
      {message.text && (
        <div className={`message-alert ${message.type}`}>
          {message.text}
        </div>
      )
      }

      < div className="section-header" >
        <h2>School Information</h2>
      </div >

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* School Name */}
          <div className={`form-group ${errors.schoolName ? 'form-group--error' : ''}`}>
            <label htmlFor="schoolName">School Name</label>
            <input
              type="text"
              id="schoolName"
              name="schoolName"
              value={formData.schoolName}
              onChange={handleChange}
              // Not required per prompt, but good practice. Prompt said "Address is required", implied others might not be strict?
              // "Fields to include (all empty initially)... Address: textarea (must be validated)"
              // "Academic Year Settings... required"
              // Only enforced requirements requested in prompt.
              placeholder="Enter school name"
            />
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          {/* Email Address */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>

          {/* Website */}
          <div className="form-group">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="Enter website URL"
            />
          </div>

          {/* Address - Full Width */}
          <div className={`form-group form-group--full ${errors.address ? 'form-group--error' : ''}`}>
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter full address"
              rows={3}
            />
            {errors.address && <span className="error-text">{errors.address}</span>}
          </div>
        </div>

        <div className="academic-settings">
          <h3>Academic Year Settings</h3>
          <div className="academic-grid">
            {/* Academic Year */}
            <div className={`form-group ${errors.academicYear ? 'form-group--error' : ''}`}>
              <label htmlFor="academicYear">Academic Year</label>
              <select
                id="academicYear"
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">Select Year</option>
                {ACADEMIC_YEARS.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              {errors.academicYear && <span className="error-text">{errors.academicYear}</span>}
            </div>

            {/* Session Start Date */}
            <div className={`form-group ${errors.startDate ? 'form-group--error' : ''}`}>
              <label htmlFor="startDate">Session Start Date</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.startDate && <span className="error-text">{errors.startDate}</span>}
            </div>

            {/* Session End Date */}
            <div className={`form-group ${errors.endDate ? 'form-group--error' : ''}`}>
              <label htmlFor="endDate">Session End Date</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.endDate && <span className="error-text">{errors.endDate}</span>}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Save Changes</button>
          <button type="button" className="btn-secondary" onClick={handleReset}>Reset</button>
        </div>
      </form>
    </div >
  );
};

export default SchoolSettings;
