import { useState } from "react";
import Input from "../../../components/Form/Input";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

const classOptions = [
  "",
  "Nursery",
  "LKG",
  "UKG",
  "1st",
  "2nd",
  "3rd",
  "4th",
  "5th",
  "6th",
  "7th",
  "8th",
  "9th",
  "10th",
].map((v) => ({ value: v, label: v || "Select class" }));

const mediumOptions = ["", "English", "Hindi", "Telugu", "Tamil", "Kannada"].map((v) => ({
  value: v,
  label: v || "Select medium",
}));

const sectionOptions = ["", "Section A", "Section B", "Section C"].map((v) => ({
  value: v,
  label: v || "Select section",
}));

export default function AcademicInformation({ initialValues = {}, onNext, onPrevious }) {
  const [formData, setFormData] = useState({
    classAppliedFor: initialValues.classAppliedFor || "",
    sectionPreference: initialValues.sectionPreference || "",
    mediumOfInstruction: initialValues.mediumOfInstruction || "",
    previousClass: initialValues.previousClass || "",
    previousSchoolGrade: initialValues.previousSchoolGrade || "",
    transferCertificateNumber: initialValues.transferCertificateNumber || "",
  });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.classAppliedFor) nextErrors.classAppliedFor = "Class applied for is required";
    if (formData.previousSchoolGrade && Number.isNaN(parseFloat(formData.previousSchoolGrade))) {
      nextErrors.previousSchoolGrade = "Please enter a valid grade or percentage";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={2} />
      <div className="admission-card">
        <h2 className="admission-card__title">Academic Information</h2>
        <div className="admission-grid admission-grid--2">
          <CustomListInput
            label="Class Applied For"
            type="select"
            singleSelect
            isRequired
            value={formData.classAppliedFor}
            onChange={(v) => updateField("classAppliedFor", v)}
            options={classOptions}
            error={errors.classAppliedFor}
          />
          <CustomListInput
            label="Section Preference"
            type="select"
            singleSelect
            value={formData.sectionPreference}
            onChange={(v) => updateField("sectionPreference", v)}
            options={sectionOptions}
          />
          <CustomListInput
            label="Medium of Instruction"
            type="select"
            singleSelect
            value={formData.mediumOfInstruction}
            onChange={(v) => updateField("mediumOfInstruction", v)}
            options={mediumOptions}
          />
          <Input
            label="Previous Class/Grade"
            value={formData.previousClass}
            onChange={(v) => updateField("previousClass", v)}
          />
          <Input
            label="Previous School Final Grade/Percentage"
            value={formData.previousSchoolGrade}
            onChange={(v) => updateField("previousSchoolGrade", v)}
            error={errors.previousSchoolGrade}
          />
          <Input
            label="Transfer Certificate Number"
            value={formData.transferCertificateNumber}
            onChange={(v) => updateField("transferCertificateNumber", v)}
          />
        </div>
        <div className="admission-actions">
          <Button variant="outlined" colorType="primary" onClick={() => onPrevious?.(formData)}>
            ← Previous
          </Button>
          <Button
            colorType="primary"
            onClick={() => {
              if (validate()) onNext?.(formData);
            }}
          >
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
}
