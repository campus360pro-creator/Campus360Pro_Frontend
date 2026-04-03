import { useState, useEffect } from "react";
import Input from "../../../../components/Form/Input";
import CustomListInput from "../../../../components/Form/Select";
import TextArea from "../../../../components/Form/TextArea";
import "./teacherForm.scss";

export default function TeacherForm({
  teacher = null,
  isOpen,
  onClose,
  onSubmit,
  mode = "add",
}) {
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    gender: "Male",
    dob: "",
    email: "",
    phone: "",
    address: "",
    experience: 0,
    subjects: [],
    classesAssigned: [],
    qualification: "",
    department: "",
    designation: "",
    teacherLevel: "",
    salary: 0,
    workHours: "9:00 AM - 4:00 PM",
    status: "active",
    joinDate: "",
    emergencyContact: "",
    emergencyRelation: "Spouse",
    previousSchools: [],
  });
  const [errors, setErrors] = useState({});

  const teacherLevelOptions = [
    { value: "", label: "Select Teacher Level" },
    { value: "pre-primary", label: "Pre-Primary" },
    { value: "primary", label: "Primary" },
    { value: "secondary", label: "Secondary" },
  ];
  const genderOptions = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
  ];
  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "on_duty", label: "On Duty" },
    { value: "on_leave", label: "On Leave" },
    { value: "inactive", label: "Inactive" },
  ];
  const qualificationOptions = [
    { value: "", label: "Select Qualification" },
    { value: "B.Ed", label: "B.Ed" },
    { value: "M.Ed", label: "M.Ed" },
    { value: "M.A", label: "M.A" },
    { value: "M.Sc", label: "M.Sc" },
    { value: "B.Sc", label: "B.Sc" },
    { value: "Ph.D", label: "Ph.D" },
  ];
  const departmentOptions = [
    { value: "", label: "Select Department" },
    { value: "Primary", label: "Primary" },
    { value: "Secondary", label: "Secondary" },
    { value: "Arts", label: "Arts" },
    { value: "Physical Education", label: "Physical Education" },
    { value: "Science", label: "Science" },
    { value: "Languages", label: "Languages" },
  ];
  const designationOptions = [
    { value: "", label: "Select Designation" },
    { value: "Teacher", label: "Teacher" },
    { value: "Senior Teacher", label: "Senior Teacher" },
    { value: "Head Teacher", label: "Head Teacher" },
    { value: "Vice Principal", label: "Vice Principal" },
    { value: "Principal", label: "Principal" },
  ];
  const emergencyRelationOptions = [
    { value: "Spouse", label: "Spouse" },
    { value: "Father", label: "Father" },
    { value: "Mother", label: "Mother" },
    { value: "Brother", label: "Brother" },
    { value: "Sister", label: "Sister" },
    { value: "Friend", label: "Friend" },
  ];
  const subjectOptions = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Hindi",
    "History",
    "Geography",
    "Economics",
    "Computer Science",
    "Art & Craft",
    "Music",
    "Dance",
    "Physical Education",
  ];

  useEffect(() => {
    if (teacher && mode === "edit") {
      setFormData({
        ...teacher,
        subjects: teacher.subjects || [],
        classesAssigned: teacher.classesAssigned || [],
        previousSchools: teacher.previousSchools || [],
        teacherLevel: teacher.teacherLevel || "",
      });
    } else if (mode === "add") {
      setFormData({
        name: "",
        employeeId: "",
        gender: "Male",
        dob: "",
        email: "",
        phone: "",
        address: "",
        experience: 0,
        subjects: [],
        classesAssigned: [],
        qualification: "",
        department: "",
        designation: "",
        teacherLevel: "",
        salary: 0,
        workHours: "9:00 AM - 4:00 PM",
        status: "active",
        joinDate: new Date().toISOString().split("T")[0],
        emergencyContact: "",
        emergencyRelation: "Spouse",
        previousSchools: [],
      });
    }
    setErrors({});
  }, [teacher, mode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, [isOpen]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const addToList = (listType, value) => {
    if (value.trim() && !formData[listType].includes(value.trim())) {
      setFormData((prev) => ({
        ...prev,
        [listType]: [...prev[listType], value.trim()],
      }));
    }
  };

  const removeFromList = (listType, index) => {
    setFormData((prev) => ({
      ...prev,
      [listType]: prev[listType].filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.employeeId.trim()) newErrors.employeeId = "Employee ID is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.teacherLevel) newErrors.teacherLevel = "Teacher level is required";
    if (!formData.emergencyContact)
      newErrors.emergencyContact = "Emergency Contact is required";
    if (!formData.emergencyRelation)
      newErrors.emergencyRelation = "Emergency Relation is required";
    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }
    if (
      formData.phone &&
      !/^\d{10}$/.test(String(formData.phone).replace(/\D/g, ""))
    ) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (formData.experience < 0) newErrors.experience = "Experience cannot be negative";
    if (formData.experience > 50) newErrors.experience = "Experience seems too high";
    if (formData.salary < 0) newErrors.salary = "Salary cannot be negative";
    if (formData.dob && new Date(formData.dob) > new Date()) {
      newErrors.dob = "Date of birth cannot be in the future";
    }
    if (formData.joinDate && new Date(formData.joinDate) > new Date()) {
      newErrors.joinDate = "Join date cannot be in the future";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const teacherData = {
      ...formData,
      id: mode === "add" ? `T${Date.now()}` : teacher.id,
      isActiveToday: formData.status === "active" || formData.status === "on_duty",
      onDuty: formData.status === "on_duty",
      leaveBalance: 15,
      lastAttendance: new Date().toISOString().split("T")[0],
      performanceRating: "4.0",
    };
    onSubmit(teacherData, mode);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="teacher-form-modal" role="dialog" aria-modal="true">
      <div
        className="teacher-form-modal__backdrop"
        role="presentation"
        onClick={onClose}
      />
      <div className="teacher-form-modal__panel">
        <div className="teacher-form-modal__header">
          <h3 className="teacher-form-modal__title">
            {mode === "add" ? "Add New Teacher" : "Edit Teacher Profile"}
          </h3>
          <button
            type="button"
            className="teacher-form-modal__close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <form className="teacher-form-modal__form" onSubmit={handleSubmit} noValidate>
          <div className="teacher-form-modal__body">
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">
                Personal Information
              </h4>
              <div className="teacher-form-modal__grid">
                <Input
                  label="Name"
                  type="text"
                  value={formData.name}
                  onChange={(value) => handleInputChange("name", value)}
                  error={errors.name}
                  isRequired
                />
                <Input
                  label="Employee ID"
                  type="text"
                  value={formData.employeeId}
                  onChange={(value) => handleInputChange("employeeId", value)}
                  error={errors.employeeId}
                  isRequired
                />
                <CustomListInput
                  label="Gender"
                  type="select"
                  singleSelect
                  value={formData.gender}
                  onChange={(value) => handleInputChange("gender", value)}
                  options={genderOptions}
                />
                <Input
                  label="Date of Birth"
                  type="date"
                  value={formData.dob}
                  onChange={(value) => handleInputChange("dob", value)}
                  error={errors.dob}
                />
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(value) => handleInputChange("email", value)}
                  error={errors.email}
                  isRequired
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(value) => handleInputChange("phone", value)}
                  error={errors.phone}
                  placeholder="10-digit phone number"
                />
                <div className="teacher-form-modal__field teacher-form-modal__field--full">
                  <TextArea
                    label="Address"
                    value={formData.address}
                    onChange={(value) => handleInputChange("address", value)}
                    rows={3}
                  />
                </div>
              </div>
            </div>
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">
                Professional Information
              </h4>
              <div className="teacher-form-modal__grid">
                <CustomListInput
                  label="Teacher Level"
                  type="select"
                  singleSelect
                  value={formData.teacherLevel}
                  onChange={(value) => handleInputChange("teacherLevel", value)}
                  error={errors.teacherLevel}
                  options={teacherLevelOptions}
                  isRequired
                />
                <Input
                  label="Experience (Years)"
                  type="number"
                  value={formData.experience}
                  onChange={(value) => handleInputChange("experience", value)}
                  error={errors.experience}
                />
                <CustomListInput
                  label="Qualification"
                  type="select"
                  singleSelect
                  value={formData.qualification}
                  onChange={(value) => handleInputChange("qualification", value)}
                  options={qualificationOptions}
                />
                <CustomListInput
                  label="Department"
                  type="select"
                  singleSelect
                  value={formData.department}
                  onChange={(value) => handleInputChange("department", value)}
                  options={departmentOptions}
                />
                <CustomListInput
                  label="Designation"
                  type="select"
                  singleSelect
                  value={formData.designation}
                  onChange={(value) => handleInputChange("designation", value)}
                  options={designationOptions}
                />
                <Input
                  label="Salary"
                  type="number"
                  value={formData.salary}
                  onChange={(value) => handleInputChange("salary", value)}
                  error={errors.salary}
                />
                <CustomListInput
                  label="Status"
                  type="select"
                  singleSelect
                  value={formData.status}
                  onChange={(value) => handleInputChange("status", value)}
                  options={statusOptions}
                />
                <Input
                  label="Join Date"
                  type="date"
                  value={formData.joinDate}
                  onChange={(value) => handleInputChange("joinDate", value)}
                  error={errors.joinDate}
                />
                <Input
                  label="Work Hours"
                  type="text"
                  value={formData.workHours}
                  onChange={(value) => handleInputChange("workHours", value)}
                  placeholder="9:00 AM - 4:00 PM"
                />
              </div>
            </div>
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">
                Teaching Subjects
              </h4>
              <CustomListInput
                label="Subjects"
                type="select"
                listItems={formData.subjects}
                onAddItem={(value) => addToList("subjects", value)}
                onRemoveItem={(index) => removeFromList("subjects", index)}
                options={subjectOptions.map((s) => ({ value: s, label: s }))}
                addButtonText="Add Subject"
              />
            </div>
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">
                Classes Assigned
              </h4>
              <CustomListInput
                label="Classes"
                type="text"
                listItems={formData.classesAssigned}
                onAddItem={(value) => addToList("classesAssigned", value)}
                onRemoveItem={(index) => removeFromList("classesAssigned", index)}
                placeholder="e.g., Class 10-A"
                addButtonText="Add Class"
              />
            </div>
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">
                Previous Schools
              </h4>
              <CustomListInput
                label="Previous Schools"
                type="text"
                listItems={formData.previousSchools}
                onAddItem={(value) => addToList("previousSchools", value)}
                onRemoveItem={(index) => removeFromList("previousSchools", index)}
                placeholder="School name"
                addButtonText="Add School"
              />
            </div>
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">
                Emergency Contact
              </h4>
              <div className="teacher-form-modal__grid">
                <Input
                  label="Emergency Contact"
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(value) =>
                    handleInputChange("emergencyContact", value)
                  }
                  placeholder="10-digit phone number"
                  error={errors.emergencyContact}
                  isRequired
                />
                <CustomListInput
                  label="Relation"
                  type="select"
                  singleSelect
                  value={formData.emergencyRelation}
                  onChange={(value) =>
                    handleInputChange("emergencyRelation", value)
                  }
                  options={emergencyRelationOptions}
                  error={errors.emergencyRelation}
                  isRequired
                />
              </div>
            </div>
          </div>
          <div className="teacher-form-modal__footer">
            <button
              type="button"
              className="teacher-form-modal__btn teacher-form-modal__btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="teacher-form-modal__btn teacher-form-modal__btn--primary"
            >
              {mode === "add" ? "Add Teacher" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
