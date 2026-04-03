import { useState } from "react";
import Input from "../../../components/Form/Input";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

const incomeOptions = [
  { value: "", label: "Select income range" },
  { value: "<1", label: "< 1 lakh" },
  { value: "1-2", label: "1-2 lakhs" },
  { value: "2-3", label: "2-3 lakhs" },
  { value: "3-5", label: "3-5 lakhs" },
  { value: "5-7", label: "5-7 lakhs" },
  { value: "7-9", label: "7-9 lakhs" },
  { value: "9>", label: "> 9 lakhs" },
];

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidPhone = (value) => String(value || "").replace(/\D/g, "").length === 10;

export default function GuardianInformation({ initialValues = {}, onNext, onPrevious }) {
  const [formData, setFormData] = useState({
    fathersName: initialValues.fathersName || "",
    fathersPhone: initialValues.fathersPhone || "",
    fathersOccupation: initialValues.fathersOccupation || "",
    fathersEmail: initialValues.fathersEmail || "",
    mothersName: initialValues.mothersName || "",
    mothersPhone: initialValues.mothersPhone || "",
    mothersOccupation: initialValues.mothersOccupation || "",
    mothersEmail: initialValues.mothersEmail || "",
    parentsAnnualIncome: initialValues.parentsAnnualIncome || "",
    emergencyName: initialValues.emergencyName || "",
    emergencyPhone: initialValues.emergencyPhone || "",
    emergencyRelationship: initialValues.emergencyRelationship || "",
  });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "", general: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    const hasFather = [formData.fathersName, formData.fathersPhone, formData.fathersOccupation, formData.fathersEmail].some(
      (v) => String(v || "").trim(),
    );
    const hasMother = [formData.mothersName, formData.mothersPhone, formData.mothersOccupation, formData.mothersEmail].some(
      (v) => String(v || "").trim(),
    );

    if (!hasFather && !hasMother) nextErrors.general = "Please enter either father's or mother's details.";
    if (hasFather) {
      if (!formData.fathersName.trim()) nextErrors.fathersName = "Father's name is required";
      if (!formData.fathersPhone.trim()) nextErrors.fathersPhone = "Father's phone is required";
      else if (!isValidPhone(formData.fathersPhone)) nextErrors.fathersPhone = "Phone number must be 10 digits";
      if (formData.fathersEmail && !isValidEmail(formData.fathersEmail)) nextErrors.fathersEmail = "Please enter a valid email";
    }
    if (hasMother) {
      if (!formData.mothersName.trim()) nextErrors.mothersName = "Mother's name is required";
      if (!formData.mothersPhone.trim()) nextErrors.mothersPhone = "Mother's phone is required";
      else if (!isValidPhone(formData.mothersPhone)) nextErrors.mothersPhone = "Phone number must be 10 digits";
      if (formData.mothersEmail && !isValidEmail(formData.mothersEmail)) nextErrors.mothersEmail = "Please enter a valid email";
    }
    if (!formData.parentsAnnualIncome) nextErrors.parentsAnnualIncome = "Parents annual income is required";
    if (formData.emergencyPhone && !isValidPhone(formData.emergencyPhone)) {
      nextErrors.emergencyPhone = "Phone number must be 10 digits";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={3} />
      <div className="admission-card">
        <h2 className="admission-card__title">Guardian Information</h2>
        {errors.general ? <p className="admission-error">{errors.general}</p> : null}

        <h3 className="admission-section-title">Father's Information</h3>
        <div className="admission-grid admission-grid--2">
          <Input label="Father's Name" value={formData.fathersName} onChange={(v) => updateField("fathersName", v)} error={errors.fathersName} />
          <Input label="Father's Occupation" value={formData.fathersOccupation} onChange={(v) => updateField("fathersOccupation", v)} />
          <Input label="Father's Phone" value={formData.fathersPhone} onChange={(v) => updateField("fathersPhone", v)} error={errors.fathersPhone} />
          <Input label="Father's Email" value={formData.fathersEmail} onChange={(v) => updateField("fathersEmail", v)} error={errors.fathersEmail} />
        </div>

        <h3 className="admission-section-title">Mother's Information</h3>
        <div className="admission-grid admission-grid--2">
          <Input label="Mother's Name" value={formData.mothersName} onChange={(v) => updateField("mothersName", v)} error={errors.mothersName} />
          <Input label="Mother's Occupation" value={formData.mothersOccupation} onChange={(v) => updateField("mothersOccupation", v)} />
          <Input label="Mother's Phone" value={formData.mothersPhone} onChange={(v) => updateField("mothersPhone", v)} error={errors.mothersPhone} />
          <Input label="Mother's Email" value={formData.mothersEmail} onChange={(v) => updateField("mothersEmail", v)} error={errors.mothersEmail} />
        </div>

        <h3 className="admission-section-title">Income & Emergency Contact</h3>
        <div className="admission-grid admission-grid--2">
          <CustomListInput
            label="Parents Annual Income (in lakhs)"
            type="select"
            singleSelect
            isRequired
            value={formData.parentsAnnualIncome}
            onChange={(v) => updateField("parentsAnnualIncome", v)}
            options={incomeOptions}
            error={errors.parentsAnnualIncome}
          />
          <Input label="Emergency Contact Name" value={formData.emergencyName} onChange={(v) => updateField("emergencyName", v)} />
          <Input label="Emergency Contact Phone" value={formData.emergencyPhone} onChange={(v) => updateField("emergencyPhone", v)} error={errors.emergencyPhone} />
          <Input
            label="Relationship to Student"
            value={formData.emergencyRelationship}
            onChange={(v) => updateField("emergencyRelationship", v)}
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
