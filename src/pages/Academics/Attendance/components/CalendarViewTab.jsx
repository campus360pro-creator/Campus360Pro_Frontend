export default function CalendarViewTab({ data = {} }) {
  const days = data.calendarDays || [];
  return (
    <div className="attendance-tab-card">
      <h3>Attendance Calendar</h3>
      <div className="calendar-grid">
        {days.map((item) => (
          <div
            className={`calendar-cell ${
              item.attendance >= 90 ? "calendar-cell--high" : item.attendance >= 80 ? "calendar-cell--med" : "calendar-cell--low"
            }`}
            key={item.day}
          >
            {item.day}
          </div>
        ))}
      </div>
    </div>
  );
}
