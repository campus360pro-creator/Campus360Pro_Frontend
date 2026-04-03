export default function DashboardTab({ data = {} }) {
  const stats = data.stats || {};
  const cards = [
    { label: "Total Students", ...stats.totalStudents },
    { label: "Scheduled Exams", ...stats.scheduledExams },
    { label: "Average GPA", ...stats.averageGPA },
    { label: "Pending Grades", ...stats.pendingGrades },
  ];

  return (
    <div className="grades-dashboard">
      <div className="grades-metrics">
        {cards.map((card) => (
          <div className="grades-metrics__card" key={card.label}>
            <span>{card.label}</span>
            <strong>{card.value || 0}</strong>
            <small>{card.subtitle || ""}</small>
          </div>
        ))}
      </div>

      <div className="grades-grid-2">
        <div className="grades-card">
          <h3>Recent Exam Results</h3>
          {(data.recentResults || []).map((result) => (
            <div key={result.subject} className="grades-row">
              <span>{result.subject}</span>
              <small>{result.details}</small>
              <strong>{result.statusLabel}</strong>
            </div>
          ))}
        </div>
        <div className="grades-card">
          <h3>Top Performers</h3>
          {(data.topPerformers || []).map((student) => (
            <div key={student.id} className="grades-row">
              <span>{student.rank}. {student.name}</span>
              <small>{student.id}</small>
              <strong>{student.gpa}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
