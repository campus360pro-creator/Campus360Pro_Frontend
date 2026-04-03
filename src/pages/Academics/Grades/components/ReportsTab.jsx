import Button from "../../../../components/Form/Button";

export default function ReportsTab() {
  return (
    <div className="grades-reports">
      <div className="grades-report-cards">
        {[
          { title: "Report Cards", description: "Individual report cards with grades and comments", action: "Generate Report Cards" },
          { title: "Class Performance", description: "Overall class performance analytics and trends", action: "View Analytics" },
          { title: "Progress Reports", description: "Student progress tracking over time", action: "Generate Progress" },
        ].map((card) => (
          <div className="grades-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <Button colorType="primary" fullWidth>{card.action}</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
