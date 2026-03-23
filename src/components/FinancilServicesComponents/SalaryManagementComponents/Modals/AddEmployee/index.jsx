import React from 'react';
import './style.scss';

const AddEmployeeModal = ({ isOpen, onClose, employees = [] }) => {
  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>✕</button>
        <h2 className="modal__title">Add New Employee</h2>
        <p className="modal__subtitle">Add a new employee to the salary management system.</p>
        <div className="modal__form">
          <div className="modal__row">
            <div className="modal__field">
              <label className="modal__label">Full Name</label>
              <input type="text" placeholder="Enter full name" className="modal__input modal__input--error" />
            </div>
            <div className="modal__field">
              <label className="modal__label">Employee ID</label>
              <input type="text" placeholder="EMP001" className="modal__input" />
            </div>
          </div>
          <div className="modal__row">
            <div className="modal__field">
              <label className="modal__label">Designation</label>
              <select className="modal__select">
                <option>Select designation</option>
              </select>
            </div>
            <div className="modal__field">
              <label className="modal__label">Department</label>
              <select className="modal__select">
                <option>Select department</option>
              </select>
            </div>
          </div>
          <div className="modal__field">
            <label className="modal__label">Basic Salary</label>
            <input type="text" placeholder="75000" className="modal__input" />
          </div>
          <button className="modal__submit">Add Employee</button>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeeModal;