import "./teacherStatsCards.scss";

export default function TeacherStatsCards({ stats }) {
  const defaultStats = {
    totalTeachers: 0,
    activeStaff: 0,
    leadership: 0,
    avgSalary: 0,
  };
  const data = { ...defaultStats, ...stats };

  return (
    <div className="teacher-stats-cards">
      <div className="teacher-stats-cards__card">
        <div className="teacher-stats-cards__icon teacher-stats-cards__icon--blue">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M20 7C20 9.20914 18.2091 11 16 11C13.7909 11 12 9.20914 12 7C12 4.79086 13.7909 3 16 3C18.2091 3 20 4.79086 20 7Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M16 14C12.134 14 9 17.134 9 21H23C23 17.134 19.866 14 16 14Z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="teacher-stats-cards__content">
          <div className="teacher-stats-cards__value">{data.totalTeachers}</div>
          <div className="teacher-stats-cards__label">Total Teachers</div>
        </div>
      </div>
      <div className="teacher-stats-cards__card">
        <div className="teacher-stats-cards__icon teacher-stats-cards__icon--green">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path
              d="M9 12L11 14L15 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="teacher-stats-cards__content">
          <div className="teacher-stats-cards__value">{data.activeStaff}</div>
          <div className="teacher-stats-cards__label">Active Staff</div>
        </div>
      </div>
      <div className="teacher-stats-cards__card">
        <div className="teacher-stats-cards__icon teacher-stats-cards__icon--purple">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="teacher-stats-cards__content">
          <div className="teacher-stats-cards__value">{data.leadership}</div>
          <div className="teacher-stats-cards__label">Leadership</div>
        </div>
      </div>
      <div className="teacher-stats-cards__card">
        <div className="teacher-stats-cards__icon teacher-stats-cards__icon--gold">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 1V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M17 5H9.5C8.11929 5 7 6.11929 7 7.5S8.11929 10 9.5 10H14.5C15.8807 10 17 11.1193 17 12.5S15.8807 15 14.5 15H7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="teacher-stats-cards__content">
          <div className="teacher-stats-cards__value">
            ₹{Number(data.avgSalary || 0).toLocaleString()}
          </div>
          <div className="teacher-stats-cards__label">Avg. Salary</div>
        </div>
      </div>
    </div>
  );
}
