import { useMemo, useState } from "react";
import Input from "../../../../components/Form/Input";
import Button from "../../../../components/Form/Button";

export default function StudentsTable({ section, students = [], onBack, onViewStudent }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) => s.name.toLowerCase().includes(q) || String(s.roll).includes(q) || s.phone.includes(q),
    );
  }, [students, query]);

  return (
    <div className="sm-table-wrap">
      <div className="sm-panel-header">
        <Button variant="outlined" colorType="primary" onClick={onBack}>
          ← Back
        </Button>
        <h3>
          {section?.className} - Section {section?.name}
        </h3>
        <div className="sm-search">
          <Input placeholder="Search by student, roll, phone" value={query} onChange={setQuery} />
        </div>
      </div>

      <div className="sm-table">
        <div className="sm-table__head">
          <span>Roll</span>
          <span>Name</span>
          <span>Guardian</span>
          <span>Phone</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {filtered.map((student) => (
          <div className="sm-table__row" key={student.id}>
            <span>{student.roll}</span>
            <span>{student.name}</span>
            <span>{student.guardian}</span>
            <span>{student.phone}</span>
            <span className={student.status === "active" ? "ok" : "warn"}>
              {student.status === "active" ? "Active" : "Pending"}
            </span>
            <span>
              <Button size="sm" colorType="primary" onClick={() => onViewStudent?.(student)}>
                View
              </Button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
