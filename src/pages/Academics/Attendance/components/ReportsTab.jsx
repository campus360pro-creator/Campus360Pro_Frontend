import Button from "../../../../components/Form/Button";

export default function ReportsTab({ data = {} }) {
  const monthly = data.monthlyReport || {};
  return (
    <div className="attendance-tab-card">
      <h3>Monthly Report</h3>
      <div className="attendance-summary">
        <div><strong>{monthly.averageAttendance || "0%"}</strong><span>Average Attendance</span></div>
        <div><strong>{monthly.schoolDays || 0}</strong><span>School Days</span></div>
      </div>
      <div className="report-breakdown">
        {(monthly.breakdown || []).map((item) => (
          <div key={item.label} className="report-breakdown__row">
            <span>{item.label}</span>
            <div className="bar"><div style={{ width: `${item.percentage}%` }} /></div>
            <strong>{item.percentage}%</strong>
          </div>
        ))}
      </div>
      <Button colorType="primary">Download Full Report</Button>
    </div>
  );
}
