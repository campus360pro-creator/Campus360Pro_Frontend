export default function AnalyticsTab({ data = {} }) {
  return (
    <div className="grades-analytics">
      <div className="grades-metrics">
        {(data.analyticsCards || []).map((card) => (
          <div className="grades-metrics__card" key={card.label}>
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <small>{card.change}</small>
          </div>
        ))}
      </div>

      <div className="grades-card">
        <h3>Detailed Performance Metrics</h3>
        <div className="grades-grid-2">
          {(data.performanceMetrics || []).map((subject) => (
            <div className="grades-card" key={subject.name}>
              <h4>{subject.name}</h4>
              <div className="grades-row"><span>Class Average</span><strong>{subject.classAverage}</strong></div>
              <div className="grades-row"><span>Highest Score</span><strong>{subject.highestScore}</strong></div>
              <div className="grades-row"><span>Pass Rate</span><strong>{subject.passRate}</strong></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
