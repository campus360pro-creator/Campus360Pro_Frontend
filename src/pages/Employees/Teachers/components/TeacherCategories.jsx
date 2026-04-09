import "./teacherCategories.scss";

export default function TeacherCategories({ items, onSelect }) {
  return (
    <div className="teacher-categories">
      {items.map((category) => (
        <div key={category.id} className="teacher-categories__row-card">
          <div className="teacher-categories__left">
            <div className="teacher-categories__avatar">
              {category.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="teacher-categories__content">
              <div className="teacher-categories__name">{category.name}</div>
              <div className="teacher-categories__chips">
                <span className="teacher-categories__chip">
                  {category.numTeachers} Teachers
                </span>
                <span className="teacher-categories__chip">
                  {category.subjects} Subjects
                </span>
                <span className="teacher-categories__chip">
                  {category.activeStaff} Active
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="teacher-categories__cta"
            onClick={() => onSelect(category)}
          >
            View Teachers →
          </button>
        </div>
      ))}
    </div>
  );
}
