import "./style.scss";

export default function AttendenceAndStatsOverview({ title, data }) {
  return (
    <div className="overview__card">
      <h2 className="overview__title">{title}</h2>
      {data.map((item, index) => (
        <div key={index} className="overview__item">
          <span className="overview__label">{item.label}</span>
          <span className="overview__value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
