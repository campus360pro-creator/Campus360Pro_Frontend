import { useCallback, useState } from "react";
import Button from "../../../components/Form/Button";
import Input from "../../../components/Form/Input";
import CustomListInput from "../../../components/Form/Select";
import Popup from "../../../components/Popup";
import AdministrationTable from "./components/AdministrationTable";
import IndividualDetailsModal from "./components/IndividualDetailsModal";
import administrationData from "../../../data/administrationData.json";
import { validateForm } from "../../../helpers/validation";
import usePageTitle from "../../../hooks/usePageTitle";
import "./administrationPage.scss";

const ADD_ADMIN_STAFF_RULES = [
  { key: "name", label: "Full Name", required: true },
  { key: "position", label: "Position", required: true },
  { key: "department", label: "Department", required: true },
  {
    key: "phone",
    label: "Phone Number",
    required: true,
    validate: (value) => {
      const digits = String(value ?? "").replace(/\D/g, "");
      if (digits.length !== 10) return "Phone number must be 10 digits";
      return null;
    },
  },
  {
    key: "email",
    label: "Email",
    required: true,
    validate: (value) => {
      const v = String(value ?? "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        return "Please enter a valid email";
      }
      return null;
    },
  },
  { key: "status", label: "Status", required: true },
];

export default function Administration() {
  usePageTitle("Administration");
  const [staffRows, setStaffRows] = useState(() =>
    (administrationData.staff || []).map((row) => ({ ...row })),
  );

  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPosition, setNewPosition] = useState("");
  const [newDepartment, setNewDepartment] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newStatus, setNewStatus] = useState("active");
  const [addErrors, setAddErrors] = useState({});

  const handleSelectStaff = (staff) => {
    setSelectedStaff(staff);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStaff(null);
  };

  const clearAddFieldError = useCallback((fieldKey) => {
    setAddErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  }, []);

  const getNextAdminId = useCallback(() => {
    let max = 0;
    staffRows.forEach((row) => {
      const match = String(row.id ?? "").match(/^ADM(\d+)$/i);
      if (match) {
        max = Math.max(max, Number(match[1]));
      }
    });
    return `ADM${String(max + 1).padStart(3, "0")}`;
  }, [staffRows]);

  const openAddStaff = useCallback(() => {
    setNewName("");
    setNewPosition("");
    setNewDepartment("");
    setNewPhone("");
    setNewEmail("");
    setNewStatus("active");
    setAddErrors({});
    setIsAddOpen(true);
  }, []);

  const closeAddStaff = useCallback(() => {
    setAddErrors({});
    setIsAddOpen(false);
  }, []);

  const handleAddStaffSubmit = useCallback(() => {
    const values = {
      name: newName,
      position: newPosition,
      department: newDepartment,
      phone: newPhone,
      email: newEmail,
      status: newStatus,
    };
    const { ok, errors } = validateForm(values, ADD_ADMIN_STAFF_RULES);
    if (!ok) {
      setAddErrors(errors);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const nextRow = {
      id: getNextAdminId(),
      name: newName.trim(),
      position: newPosition.trim(),
      department: newDepartment.trim(),
      phone: newPhone.trim(),
      status: newStatus,
      gender: "Not set",
      dob: "Not set",
      joiningDate: today,
      experience: "0 years",
      reportingTo: "Not assigned",
      officeLocation: "Not assigned",
      email: newEmail.trim(),
      address: "Not provided",
      emergencyContact: "Not provided",
      workSchedule: "Mon-Fri",
      documents: "—",
      notes: "—",
    };

    setStaffRows((prev) => [nextRow, ...prev]);
    setAddErrors({});
    setIsAddOpen(false);
  }, [
    newName,
    newPosition,
    newDepartment,
    newPhone,
    newEmail,
    newStatus,
    getNextAdminId,
  ]);

  return (
    <div className="administration-page">
      <div className="administration-page__header">
        <div>
          <h2 className="administration-page__title">Administration Staff</h2>
          <p className="administration-page__subtitle">
            Direct administrative staff management
          </p>
        </div>
        <Button
          variant="contained"
          colorType="primary"
          size="md"
          className="administration-page__add-btn"
          onClick={openAddStaff}
        >
          Add Staff
        </Button>
      </div>
      <AdministrationTable staff={staffRows} onSelectStaff={handleSelectStaff} />

      <Popup
        open={isAddOpen}
        onClose={closeAddStaff}
        title="Add Administration Staff"
        width="720px"
        actions={
          <div className="administration-page__add-footer">
            <Button
              type="button"
              variant="outlined"
              colorType="secondary"
              size="md"
              onClick={closeAddStaff}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="contained"
              colorType="primary"
              size="md"
              onClick={handleAddStaffSubmit}
            >
              Add Staff
            </Button>
          </div>
        }
      >
        <div className="administration-page__add-grid">
          <div className="administration-page__add-field">
            <Input
              label="Full Name"
              placeholder="Enter full name"
              value={newName}
              onChange={(v) => {
                clearAddFieldError("name");
                setNewName(v);
              }}
              error={addErrors.name}
            />
          </div>

          <div className="administration-page__add-field">
            <Input
              label="Position"
              placeholder="Enter position"
              value={newPosition}
              onChange={(v) => {
                clearAddFieldError("position");
                setNewPosition(v);
              }}
              error={addErrors.position}
            />
          </div>

          <div className="administration-page__add-field">
            <Input
              label="Department"
              placeholder="Enter department"
              value={newDepartment}
              onChange={(v) => {
                clearAddFieldError("department");
                setNewDepartment(v);
              }}
              error={addErrors.department}
            />
          </div>

          <div className="administration-page__add-field">
            <Input
              label="Phone Number"
              placeholder="9876543210"
              value={newPhone}
              onChange={(v) => {
                clearAddFieldError("phone");
                setNewPhone(v);
              }}
              error={addErrors.phone}
            />
          </div>

          <div className="administration-page__add-field">
            <Input
              label="Email"
              placeholder="name@school.edu"
              value={newEmail}
              onChange={(v) => {
                clearAddFieldError("email");
                setNewEmail(v);
              }}
              error={addErrors.email}
            />
          </div>

          <div className="administration-page__add-field">
            <CustomListInput
              label="Status"
              type="select"
              singleSelect
              value={newStatus}
              onChange={(v) => {
                clearAddFieldError("status");
                setNewStatus(v);
              }}
              options={[
                { label: "Active", value: "active" },
                { label: "Inactive", value: "inactive" },
              ]}
              error={addErrors.status}
            />
          </div>
        </div>
      </Popup>

      <IndividualDetailsModal
        open={isModalOpen}
        staff={selectedStaff}
        onClose={handleCloseModal}
      />
    </div>
  );
}
