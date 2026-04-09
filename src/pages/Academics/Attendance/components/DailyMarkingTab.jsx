import { useState } from "react";
import Input from "../../../../components/Form/Input";
import CustomListInput from "../../../../components/Form/Select";
import Button from "../../../../components/Form/Button";

export default function DailyMarkingTab({ data = {} }) {
  const [selectedClass, setSelectedClass] = useState("Grade 10-A");
  const [search, setSearch] = useState("");
  const students = (data.studentsdata || []).filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="attendance-tab-card">
      <div className="attendance-filters">
        <CustomListInput
          label="Class"
          type="select"
          singleSelect
          value={selectedClass}
          onChange={setSelectedClass}
          options={["Grade 10-A", "Grade 9-B", "Grade 8-C"].map((v) => ({ value: v, label: v }))}
        />
        <Input label="Search Students" placeholder="Search by name or roll number" value={search} onChange={setSearch} />
      </div>

      <div className="attendance-summary">
        <div><strong>{data.summaryStats?.total || 0}</strong><span>Total</span></div>
        <div><strong>{data.summaryStats?.present || 0}</strong><span>Present</span></div>
        <div><strong>{data.summaryStats?.absent || 0}</strong><span>Absent</span></div>
        <div><strong>{data.summaryStats?.late || 0}</strong><span>Late</span></div>
      </div>

      <div className="attendance-list">
        {students.map((student) => (
          <div className="attendance-list__row" key={student.id}>
            <div>
              <strong>{student.name}</strong>
              <p>{student.roll}</p>
            </div>
            <div className="attendance-list__progress">
              <div className="bar"><div style={{ width: `${student.attendance}%` }} /></div>
              <span>{student.attendance}%</span>
            </div>
            <div className="attendance-list__actions">
              <Button size="sm" colorType="success">Present</Button>
              <Button size="sm" colorType="danger">Absent</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
