import React from 'react';
import './style.scss';

const AdvanceRequestModal = ({ isOpen, onClose, employees = [] }) => {
  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>✕</button>
        <h2 className="modal__title">New Advance Request</h2>
        <p className="modal__subtitle">Submit a new advance salary request</p>
        <div className="modal__form">
          <div className="modal__field">
            <label className="modal__label">Employee</label>
            <select className="modal__select">
              <option>Select employee</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          </div>
          <div className="modal__field">
            <label className="modal__label">Amount</label>
            <input type="text" placeholder="15000" className="modal__input" />
          </div>
          <div className="modal__field">
            <label className="modal__label">Reason</label>
            <textarea placeholder="Reason for advance request..." className="modal__textarea" rows="4"></textarea>
          </div>
          <button className="modal__submit">Submit Request</button>
        </div>
      </div>
    </div>
  );
};

export default AdvanceRequestModal;