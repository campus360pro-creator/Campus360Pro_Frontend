import { useMemo, useState } from "react";
import Input from "../../../../components/Form/Input";
import Button from "../../../../components/Form/Button";
import Popup from "../../../../components/Popup";

export default function GradesTab({ data = {} }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const rows = data.studentGrades || [];
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return rows;
    return rows.filter((r) => r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
  }, [rows, query]);

  return (
    <div className="grades-grid-2">
      <div className="grades-card">
        <div className="grades-card__header">
          <h3>Student Grades</h3>
          <div className="grades-inline">
            <Input placeholder="Search students..." value={query} onChange={setQuery} />
            <Button colorType="primary" onClick={() => setOpen(true)}>Enter Grades</Button>
          </div>
        </div>
        <div className="grades-table">
          <div className="grades-table__head">
            <span>Student</span><span>Math</span><span>Physics</span><span>Chemistry</span><span>GPA</span><span>Rank</span>
          </div>
          {filtered.map((student) => (
            <div className="grades-table__row" key={student.id}>
              <span>{student.name} ({student.id})</span>
              <span>{student.math}</span>
              <span>{student.physics}</span>
              <span>{student.chemistry}</span>
              <span>{student.gpa}</span>
              <span>{student.rank}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grades-card">
        <h3>Grade Distribution</h3>
        {(data.gradeDistribution || []).map((item) => (
          <div className="grades-row" key={item.grade}>
            <span>{item.grade}</span>
            <div className="bar"><div style={{ width: `${item.percentage}%` }} /></div>
            <strong>{item.percentage}%</strong>
          </div>
        ))}
      </div>

      <Popup
        open={open}
        onClose={() => setOpen(false)}
        title="Enter Student Grades"
        width="720px"
        actions={<Button colorType="primary" onClick={() => setOpen(false)}>Save Grades</Button>}
      >
        <div className="grades-entry-grid">
          {rows.map((student) => (
            <div className="grades-entry-grid__row" key={student.id}>
              <span>{student.name}</span>
              <Input placeholder="Math" />
              <Input placeholder="Physics" />
              <Input placeholder="Chemistry" />
            </div>
          ))}
        </div>
      </Popup>
    </div>
  );
}
