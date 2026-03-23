import "./style.scss";

export default function UpcomingEventsList({ data }) {
  return (
    <div className="events">
      <h2 className="events__title">Upcoming Events</h2>
      <div className="events__list">
        {data.map((event) => (
          <div key={event.id} className="event">
            <div className="event__info">
              <div className="event__name">{event.name}</div>
              <div className="event__details">
                {event.date} • {event.location}
              </div>
            </div>
            <span className={`event__badge event__badge--${event.badgeType}`}>
              {event.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
