export default function AttendanceStatsCards({ stats = {} }) {
  const cards = [
    { label: "Total Students", value: stats.totalStudents?.value, note: stats.totalStudents?.subtitle },
    { label: "Present Today", value: stats.presentToday?.value, note: stats.presentToday?.change },
    { label: "Absent Today", value: stats.absentToday?.value, note: stats.absentToday?.change },
    { label: "Late Arrivals", value: stats.lateArrivals?.value, note: stats.lateArrivals?.change },
  ];

  return (
    <div className="attendance-stats-grid">
      {cards.map((card) => (
        <div className="attendance-stats-card" key={card.label}>
          <span>{card.label}</span>
          <strong>{card.value || "-"}</strong>
          <small>{card.note || ""}</small>
        </div>
      ))}
    </div>
  );
}
