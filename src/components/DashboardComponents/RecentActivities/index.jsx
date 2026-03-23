import "./style.scss";

export default function RecentActivitiesList({ data }) {
  return (
    <div className="activities">
      <div className="activities__header">
        <h2 className="activities__title">Recent Activities</h2>
        <span className="activities__badge">Live</span>
      </div>

      <div className="activities__list">
        {data.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="activity">
              <div
                className={`activity__icon activity__icon--${activity.type}`}
              >
                <Icon size={16} />
              </div>
              <div className="activity__content">
                <div className="activity__header">
                  <div className="activity__info">
                    <div className="activity__title">{activity.title}</div>
                    <div className="activity__subtitle">
                      {activity.subtitle}
                    </div>
                  </div>
                  <div className="activity__meta">
                    {activity.amount && (
                      <span className="activity__amount">
                        {activity.amount}
                      </span>
                    )}
                    <span className="activity__time">{activity.time}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
