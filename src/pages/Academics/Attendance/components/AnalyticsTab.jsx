export default function AnalyticsTab({ data = {} }) {
  const trends = data.attendanceTrends || [];
  const correlation = data.performanceCorrelation || [];

  return (
    <div className="attendance-analytics-grid">
      <div className="attendance-tab-card">
        <h3>Attendance Trends</h3>
        {trends.map((t) => (
          <div className="report-breakdown__row" key={t.date}>
            <span>{t.date}</span>
            <div className="bar"><div style={{ width: `${t.percentage}%` }} /></div>
            <strong>{t.percentage}%</strong>
          </div>
        ))}
      </div>
      <div className="attendance-tab-card">
        <h3>Performance Correlation</h3>
        <div className="attendance-correlation">
          {correlation.map((item) => (
            <div key={item.header} className={`attendance-correlation__card ${item.type}`}>
              <strong>{item.header}</strong>
              <h4>{item.value}</h4>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
