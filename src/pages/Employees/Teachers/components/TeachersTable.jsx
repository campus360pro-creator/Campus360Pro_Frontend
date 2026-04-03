import "./teachersTable.scss";

export default function TeachersTable({ teachers, onSelectTeacher, onBack }) {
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
        className={`teachers-table__badge teachers-table__badge--${config.class}`}
      >
        {config.label}
      </span>
    );
  };

  return (
    <div className="teachers-table">
      <div className="teachers-table__header">
        {onBack && (
          <button
            type="button"
            className="teachers-table__back"
            onClick={onBack}
          >
            ← Back
          </button>
        )}
        <div className="teachers-table__title">Teachers</div>
        <div className="teachers-table__stats">
          <div className="teachers-table__stat">
            <span>Total:</span> {teachers.length}
          </div>
          <div className="teachers-table__stat">
            <span>Active:</span>{" "}
            {teachers.filter((t) => t.status === "active").length}
          </div>
        </div>
      </div>
      <div className="teachers-table__container">
        <table className="teachers-table__table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Subject</th>
              <th>Experience</th>
              <th>Designation</th>
              <th>Status</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr
                key={teacher.id}
                onClick={() => onSelectTeacher && onSelectTeacher(teacher)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSelectTeacher?.(teacher);
                }}
                tabIndex={0}
                role="button"
              >
                <td>{teacher.employeeId}</td>
                <td>
                  <div className="teachers-table__name">
                    <div className="teachers-table__avatar">
                      {teacher.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    {teacher.name}
                  </div>
                </td>
                <td>{teacher.subjects.join(", ")}</td>
                <td>{teacher.experience} years</td>
                <td>{teacher.designation}</td>
                <td>{getStatusBadge(teacher.status)}</td>
                <td>{teacher.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
