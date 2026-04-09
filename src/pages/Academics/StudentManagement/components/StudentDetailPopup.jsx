import Popup from "../../../../components/Popup";
import Button from "../../../../components/Form/Button";

export default function StudentDetailPopup({ student, onClose }) {
  if (!student) return null;

  return (
    <Popup
      open={!!student}
      onClose={onClose}
      title="Student Details"
      width="760px"
      actions={
        <Button colorType="primary" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="sm-detail-grid">
        <div>
          <label>Name</label>
          <p>{student.name}</p>
        </div>
        <div>
          <label>Roll</label>
          <p>{student.roll}</p>
        </div>
        <div>
          <label>Class</label>
          <p>{student.className}</p>
        </div>
        <div>
          <label>Section</label>
          <p>{student.section}</p>
        </div>
        <div>
          <label>Guardian</label>
          <p>{student.guardian}</p>
        </div>
        <div>
          <label>Phone</label>
          <p>{student.phone}</p>
        </div>
        <div>
          <label>Attendance</label>
          <p>{student.attendance}%</p>
        </div>
        <div>
          <label>Fee Status</label>
          <p>{student.feeStatus}</p>
        </div>
      </div>
    </Popup>
  );
}
