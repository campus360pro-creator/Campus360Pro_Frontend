import "./teacherDetailModal.scss";

function yearsAtCurrentSchool(joinDate) {
  if (!joinDate) return "—";
  const d = new Date(joinDate);
  if (Number.isNaN(d.getTime())) return "—";
  const diff = Date.now() - d.getTime();
  const y = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
  return `${Math.max(0, y)} years`;
}

export default function TeacherDetailModal({
  open,
  teacher,
  onClose,
  onEdit,
}) {
  if (!open || !teacher) return null;

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: "active", label: "Active" },
      on_duty: { class: "on-duty", label: "On Duty" },
      on_leave: { class: "on-leave", label: "On Leave" },
      inactive: { class: "inactive", label: "Inactive" },
    };
    const config = statusConfig[status] || statusConfig.inactive;
    return (
      <span
        className={`teacher-modal__status-badge teacher-modal__status-badge--${config.class}`}
      >
        {config.label}
      </span>
    );
  };

  return (
    <div className="teacher-modal" role="dialog" aria-modal="true">
      <div
        className="teacher-modal__backdrop"
        role="presentation"
        onClick={onClose}
      />
      <div className="teacher-modal__panel">
        <div className="teacher-modal__header">
          <h3 className="teacher-modal__title">Teacher Details</h3>
          <button type="button" className="teacher-modal__close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="teacher-modal__body">
          <div className="teacher-modal__profile">
            <div className="teacher-modal__avatar">
              {teacher.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="teacher-modal__profile-info">
              <div className="teacher-modal__name">{teacher.name}</div>
              <div className="teacher-modal__designation">
                {teacher.designation}
              </div>
              <div className="teacher-modal__join-date">
                Joined: {teacher.joinDate}
              </div>
              {getStatusBadge(teacher.status)}
            </div>
          </div>
          <div className="teacher-modal__section">
            <h4 className="teacher-modal__section-title">Personal Information</h4>
            <div className="teacher-modal__grid">
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Employee ID</span>
                <span className="teacher-modal__row-value">
                  {teacher.employeeId}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Gender</span>
                <span className="teacher-modal__row-value">{teacher.gender}</span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Date of Birth</span>
                <span className="teacher-modal__row-value">{teacher.dob}</span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Email</span>
                <span className="teacher-modal__row-value">{teacher.email}</span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Phone</span>
                <span className="teacher-modal__row-value">{teacher.phone}</span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Address</span>
                <span className="teacher-modal__row-value">{teacher.address}</span>
              </div>
            </div>
          </div>
          <div className="teacher-modal__section">
            <h4 className="teacher-modal__section-title">
              Professional Information
            </h4>
            <div className="teacher-modal__grid">
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Teacher Level</span>
                <span className="teacher-modal__row-value">
                  {teacher.teacherLevel === "pre-primary"
                    ? "Pre-Primary"
                    : teacher.teacherLevel === "primary"
                      ? "Primary"
                      : teacher.teacherLevel === "secondary"
                        ? "Secondary"
                        : teacher.teacherLevel || "Not specified"}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Experience</span>
                <span className="teacher-modal__row-value">
                  {teacher.experience} years
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Subjects</span>
                <span className="teacher-modal__row-value">
                  {teacher.subjects.join(", ")}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Classes Assigned</span>
                <span className="teacher-modal__row-value">
                  {teacher.classesAssigned.join(", ")}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Qualification</span>
                <span className="teacher-modal__row-value">
                  {teacher.qualification}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Department</span>
                <span className="teacher-modal__row-value">
                  {teacher.department}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Salary</span>
                <span className="teacher-modal__row-value">
                  ₹{Number(teacher.salary || 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
          <div className="teacher-modal__section">
            <h4 className="teacher-modal__section-title">
              Work Schedule & Status
            </h4>
            <div className="teacher-modal__grid">
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Work Hours</span>
                <span className="teacher-modal__row-value">
                  {teacher.workHours}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Is Active Today</span>
                <span className="teacher-modal__row-value">
                  {teacher.isActiveToday ? "Yes" : "No"}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">On Duty</span>
                <span className="teacher-modal__row-value">
                  {teacher.onDuty ? "Yes" : "No"}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Leave Balance</span>
                <span className="teacher-modal__row-value">
                  {teacher.leaveBalance} days
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">
                  Last Attendance
                </span>
                <span className="teacher-modal__row-value">
                  {teacher.lastAttendance}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">
                  Performance Rating
                </span>
                <span className="teacher-modal__row-value">
                  {teacher.performanceRating}/5
                </span>
              </div>
            </div>
          </div>
          <div className="teacher-modal__section">
            <h4 className="teacher-modal__section-title">Work History</h4>
            <div className="teacher-modal__grid">
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Previous Schools</span>
                <span className="teacher-modal__row-value">
                  {teacher.previousSchools && teacher.previousSchools.length > 0
                    ? teacher.previousSchools.join(", ")
                    : "No previous experience"}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Current School</span>
                <span className="teacher-modal__row-value">Campus360 School</span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">
                  Years at Current School
                </span>
                <span className="teacher-modal__row-value">
                  {yearsAtCurrentSchool(teacher.joinDate)}
                </span>
              </div>
            </div>
          </div>
          <div className="teacher-modal__section">
            <h4 className="teacher-modal__section-title">Emergency Contact</h4>
            <div className="teacher-modal__grid">
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">
                  Emergency Contact
                </span>
                <span className="teacher-modal__row-value">
                  {teacher.emergencyContact}
                </span>
              </div>
              <div className="teacher-modal__row">
                <span className="teacher-modal__row-label">Relation</span>
                <span className="teacher-modal__row-value">
                  {teacher.emergencyRelation}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="teacher-modal__footer">
          <div className="teacher-modal__footer-left">
            <button
              type="button"
              className="teacher-modal__btn teacher-modal__btn--secondary"
              onClick={() => onEdit && onEdit(teacher)}
            >
              Edit Profile
            </button>
            <button type="button" className="teacher-modal__btn teacher-modal__btn--secondary">
              View Schedule
            </button>
          </div>
          <div className="teacher-modal__footer-right">
            <button
              type="button"
              className="teacher-modal__btn teacher-modal__btn--secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button type="button" className="teacher-modal__btn teacher-modal__btn--primary">
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
