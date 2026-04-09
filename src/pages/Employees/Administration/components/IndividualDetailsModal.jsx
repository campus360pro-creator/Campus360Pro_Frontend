import { createPortal } from "react-dom";
import "./individualDetailsModal.scss";

export default function IndividualDetailsModal({ open, staff, onClose }) {
  if (!open || !staff) return null;

  return createPortal(
    <div className="staff-modal" role="dialog" aria-modal="true">
      <div
        className="staff-modal__backdrop"
        role="presentation"
        onClick={onClose}
      />
      <div className="staff-modal__panel">
        <div className="staff-modal__header">
          <h3 className="staff-modal__title">Staff Details</h3>
          <button type="button" className="staff-modal__close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="staff-modal__body">
          <div style={{ textAlign: "center", padding: "10px 0 6px 0" }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                margin: "0 auto 10px auto",
                display: "grid",
                placeItems: "center",
                background: "#e0e7ff",
                color: "#3730a3",
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              {staff.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div style={{ fontWeight: 700, fontSize: 18, color: "#111827" }}>
              {staff.name}
            </div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{staff.position}</div>
          </div>
          <div className="staff-modal__section">
            <h4 className="staff-modal__section-title">Profile</h4>
            <div className="staff-modal__grid">
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Employee ID</span>
                <span className="staff-modal__row-value">{staff.id}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Gender</span>
                <span className="staff-modal__row-value">{staff.gender}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">DOB</span>
                <span className="staff-modal__row-value">{staff.dob}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Status</span>
                <span className="staff-modal__row-value">{staff.status}</span>
              </div>
            </div>
          </div>
          <div className="staff-modal__section">
            <h4 className="staff-modal__section-title">Employment Details</h4>
            <div className="staff-modal__grid">
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Position</span>
                <span className="staff-modal__row-value">{staff.position}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Department</span>
                <span className="staff-modal__row-value">{staff.department}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Joining Date</span>
                <span className="staff-modal__row-value">{staff.joiningDate}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Experience</span>
                <span className="staff-modal__row-value">{staff.experience}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Reporting To</span>
                <span className="staff-modal__row-value">{staff.reportingTo}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Office Location</span>
                <span className="staff-modal__row-value">{staff.officeLocation}</span>
              </div>
            </div>
          </div>
          <div className="staff-modal__section">
            <h4 className="staff-modal__section-title">Contact Information</h4>
            <div className="staff-modal__grid">
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Phone</span>
                <span className="staff-modal__row-value">{staff.phone}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Email</span>
                <span className="staff-modal__row-value">{staff.email}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Address</span>
                <span className="staff-modal__row-value">{staff.address}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Emergency Contact</span>
                <span className="staff-modal__row-value">
                  {staff.emergencyContact}
                </span>
              </div>
            </div>
          </div>
          <div className="staff-modal__section">
            <h4 className="staff-modal__section-title">Work & Documents</h4>
            <div className="staff-modal__grid">
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Work Schedule</span>
                <span className="staff-modal__row-value">{staff.workSchedule}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Documents</span>
                <span className="staff-modal__row-value">{staff.documents}</span>
              </div>
              <div className="staff-modal__row">
                <span className="staff-modal__row-label">Notes</span>
                <span className="staff-modal__row-value">{staff.notes}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="staff-modal__footer">
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="staff-modal__btn staff-modal__btn--secondary">
              Deactivate
            </button>
            <button type="button" className="staff-modal__btn staff-modal__btn--secondary">
              Assign Task
            </button>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="staff-modal__btn staff-modal__btn--secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button type="button" className="staff-modal__btn staff-modal__btn--primary">
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
