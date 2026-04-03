import Button from "../../../../components/Form/Button";

export default function ScheduleTab({ data = {} }) {
  return (
    <div className="grades-card">
      <div className="grades-card__header">
        <h3>Exam Schedule</h3>
        <Button colorType="primary">Schedule Exam</Button>
      </div>
      <div className="grades-table">
        <div className="grades-table__head">
          <span>Subject</span>
          <span>Date & Time</span>
          <span>Duration</span>
          <span>Room</span>
          <span>Teacher</span>
          <span>Status</span>
        </div>
        {(data.examSchedule || []).map((exam) => (
          <div className="grades-table__row" key={`${exam.subject}-${exam.date}`}>
            <span>{exam.subject}</span>
            <span>{exam.date} {exam.time}</span>
            <span>{exam.duration}</span>
            <span>{exam.room}</span>
            <span>{exam.teacher}</span>
            <span>{exam.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
