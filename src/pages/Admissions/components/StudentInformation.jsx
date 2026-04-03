import { useState } from "react";
import Input from "../../../components/Form/Input";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

const genderOptions = [
  { value: "", label: "Select gender" },
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
];

const bloodGroupOptions = [
  { value: "", label: "Select blood group" },
  { value: "A+", label: "A+" },
  { value: "A-", label: "A-" },
  { value: "B+", label: "B+" },
  { value: "B-", label: "B-" },
  { value: "O+", label: "O+" },
  { value: "O-", label: "O-" },
  { value: "AB+", label: "AB+" },
  { value: "AB-", label: "AB-" },
];

const nationalityOptions = [
  { value: "India", label: "India" },
  { value: "Other", label: "Other" },
];

const academicYearOptions = [
  { value: "2024-25", label: "2024-25" },
  { value: "2025-26", label: "2025-26" },
];

export default function StudentInformation({ initialValues = {}, onNext }) {
  const [formData, setFormData] = useState({
    firstName: initialValues.firstName || "",
    lastName: initialValues.lastName || "",
    gender: initialValues.gender || "",
    dateOfBirth: initialValues.dateOfBirth || "",
    bloodGroup: initialValues.bloodGroup || "",
    religion: initialValues.religion || "",
    nationality: initialValues.nationality || "India",
    previousSchool: initialValues.previousSchool || "",
    academicYear: initialValues.academicYear || "2024-25",
  });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.firstName.trim()) nextErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) nextErrors.lastName = "Last name is required";
    if (!formData.gender) nextErrors.gender = "Gender is required";
    if (!formData.dateOfBirth) {
      nextErrors.dateOfBirth = "Date of birth is required";
    } else {
      const today = new Date();
      const dob = new Date(formData.dateOfBirth);
      const age = today.getFullYear() - dob.getFullYear();
      if (age < 3 || age > 18) nextErrors.dateOfBirth = "Age must be between 3 and 18 years";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    onNext?.({
      ...formData,
      fullName: `${formData.firstName} ${formData.lastName}`.trim(),
    });
  };

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={1} />
      <div className="admission-card">
        <h2 className="admission-card__title">Student Information</h2>
        <div className="admission-grid admission-grid--2">
          <Input
            label="First Name"
            isRequired
            value={formData.firstName}
            onChange={(v) => updateField("firstName", v)}
            error={errors.firstName}
          />
          <Input
            label="Last Name"
            isRequired
            value={formData.lastName}
            onChange={(v) => updateField("lastName", v)}
            error={errors.lastName}
          />
          <CustomListInput
            label="Gender"
            type="select"
            singleSelect
            isRequired
            value={formData.gender}
            onChange={(v) => updateField("gender", v)}
            options={genderOptions}
            error={errors.gender}
          />
          <Input
            label="Date of Birth"
            type="date"
            isRequired
            value={formData.dateOfBirth}
            onChange={(v) => updateField("dateOfBirth", v)}
            error={errors.dateOfBirth}
          />
          <CustomListInput
            label="Blood Group"
            type="select"
            singleSelect
            value={formData.bloodGroup}
            onChange={(v) => updateField("bloodGroup", v)}
            options={bloodGroupOptions}
          />
          <Input
            label="Religion"
            value={formData.religion}
            onChange={(v) => updateField("religion", v)}
          />
          <CustomListInput
            label="Nationality"
            type="select"
            singleSelect
            value={formData.nationality}
            onChange={(v) => updateField("nationality", v)}
            options={nationalityOptions}
          />
          <Input
            label="Previous School"
            value={formData.previousSchool}
            onChange={(v) => updateField("previousSchool", v)}
          />
          <CustomListInput
            label="Academic Year"
            type="select"
            singleSelect
            value={formData.academicYear}
            onChange={(v) => updateField("academicYear", v)}
            options={academicYearOptions}
          />
        </div>
        <div className="admission-actions">
          <Button colorType="primary" onClick={handleNext}>
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
}
