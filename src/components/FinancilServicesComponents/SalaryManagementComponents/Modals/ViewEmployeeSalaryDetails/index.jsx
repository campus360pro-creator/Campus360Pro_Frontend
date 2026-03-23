import React from 'react';
import './style.scss';

const ViewEmployeeSalaryDetailsModal = ({ isOpen, onClose, employee }) => {
  if (!isOpen || !employee) return null;

  const {
    id,
    name,
    designation,
    basicSalary,
    allowances,
    deductions,
    netSalary,
    status,
    initials
  } = employee;

  // Mock additional details for the modal
  const employeeDetails = {
    department: 'Engineering',
    joiningDate: '2023-01-15',
    hra: 22500,
    transport: 3000,
    medical: 2500,
    otherAllowances: 1000,
    pf: 9000,
    esi: 1125,
    tax: 12000,
    otherDeductions: 500
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>✕</button>
        
        <div className="modal__header">
          <h2 className="modal__title">{name} - Salary Details</h2>
          <p className="modal__subtitle">Complete salary breakdown and information</p>
        </div>

        <div className="modal__body">
          <div className="modal__grid">
            {/* Left Column */}
            <div className="modal__column">
              {/* Basic Information */}
              <div className="modal__section">
                <h3 className="modal__section-title">Basic Information</h3>
                <div className="modal__info-list">
                  <div className="modal__info-item">
                    <span className="modal__info-label">Employee ID:</span>
                    <span className="modal__info-value">{id}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Department:</span>
                    <span className="modal__info-value">{employeeDetails.department}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Joining Date:</span>
                    <span className="modal__info-value">{employeeDetails.joiningDate}</span>
                  </div>
                </div>
              </div>

              {/* Allowances */}
              <div className="modal__section">
                <h3 className="modal__section-title">Allowances</h3>
                <div className="modal__info-list">
                  <div className="modal__info-item">
                    <span className="modal__info-label">HRA:</span>
                    <span className="modal__info-value modal__info-value--positive">₹{employeeDetails.hra.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Transport:</span>
                    <span className="modal__info-value modal__info-value--positive">₹{employeeDetails.transport.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Medical:</span>
                    <span className="modal__info-value modal__info-value--positive">₹{employeeDetails.medical.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Other:</span>
                    <span className="modal__info-value modal__info-value--positive">₹{employeeDetails.otherAllowances.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="modal__column">
              {/* Salary Summary */}
              <div className="modal__section">
                <h3 className="modal__section-title">Salary Summary</h3>
                <div className="modal__info-list">
                  <div className="modal__info-item">
                    <span className="modal__info-label">Basic Salary:</span>
                    <span className="modal__info-value">₹{basicSalary.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Net Salary:</span>
                    <span className="modal__info-value modal__info-value--bold">₹{netSalary.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Deductions */}
              <div className="modal__section">
                <h3 className="modal__section-title">Deductions</h3>
                <div className="modal__info-list">
                  <div className="modal__info-item">
                    <span className="modal__info-label">PF:</span>
                    <span className="modal__info-value modal__info-value--negative">₹{employeeDetails.pf.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">ESI:</span>
                    <span className="modal__info-value modal__info-value--negative">₹{employeeDetails.esi.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Tax:</span>
                    <span className="modal__info-value modal__info-value--negative">₹{employeeDetails.tax.toLocaleString()}</span>
                  </div>
                  <div className="modal__info-item">
                    <span className="modal__info-label">Other:</span>
                    <span className="modal__info-value modal__info-value--negative">₹{employeeDetails.otherDeductions.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEmployeeSalaryDetailsModal;
