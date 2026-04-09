import { useState } from "react";
import Input from "../../../components/Form/Input";
import TextArea from "../../../components/Form/TextArea";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

const stateOptions = [
  "",
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Maharashtra",
  "Delhi",
  "Other",
].map((v) => ({ value: v, label: v || "Select state" }));

const validatePincode = (v) => /^[1-9][0-9]{5}$/.test(String(v || ""));

export default function AddressInformation({ initialValues = {}, onNext, onPrevious }) {
  const [formData, setFormData] = useState({
    presentAddress: initialValues.presentAddress || "",
    permanentAddress: initialValues.permanentAddress || "",
    sameAsPresent: initialValues.sameAsPresent ?? true,
    presentCity: initialValues.presentCity || "",
    presentState: initialValues.presentState || "",
    presentPincode: initialValues.presentPincode || "",
    permanentCity: initialValues.permanentCity || "",
    permanentState: initialValues.permanentState || "",
    permanentPincode: initialValues.permanentPincode || "",
    transportRequired: initialValues.transportRequired || "",
    pickupPoint: initialValues.pickupPoint || "",
    dropPoint: initialValues.dropPoint || "",
    sameAsPickup: initialValues.sameAsPickup || false,
  });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.presentAddress.trim()) nextErrors.presentAddress = "Present address is required";
    if (!formData.presentCity.trim()) nextErrors.presentCity = "City is required";
    if (!formData.presentPincode.trim()) nextErrors.presentPincode = "PIN Code is required";
    else if (!validatePincode(formData.presentPincode)) nextErrors.presentPincode = "Please enter a valid 6-digit PIN code";

    if (!formData.sameAsPresent) {
      if (!formData.permanentAddress.trim()) nextErrors.permanentAddress = "Permanent address is required";
      if (!formData.permanentCity.trim()) nextErrors.permanentCity = "Permanent city is required";
      if (!formData.permanentPincode.trim()) nextErrors.permanentPincode = "Permanent PIN code is required";
      else if (!validatePincode(formData.permanentPincode)) nextErrors.permanentPincode = "Please enter a valid 6-digit PIN code";
    }

    if (!formData.transportRequired) nextErrors.transportRequired = "Transport Required is required";
    if (formData.transportRequired === "Yes") {
      if (!formData.pickupPoint.trim()) nextErrors.pickupPoint = "Pickup point is required";
      if (!formData.sameAsPickup && !formData.dropPoint.trim()) nextErrors.dropPoint = "Drop point is required";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={4} />
      <div className="admission-card">
        <h2 className="admission-card__title">Address Information</h2>

        <h3 className="admission-section-title">Present Address</h3>
        <div className="admission-grid admission-grid--3">
          <TextArea
            className="admission-grid__full"
            label="Present Address"
            isRequired
            value={formData.presentAddress}
            onChange={(v) => updateField("presentAddress", v)}
            error={errors.presentAddress}
          />
          <Input label="City" isRequired value={formData.presentCity} onChange={(v) => updateField("presentCity", v)} error={errors.presentCity} />
          <CustomListInput
            label="State"
            type="select"
            singleSelect
            value={formData.presentState}
            onChange={(v) => updateField("presentState", v)}
            options={stateOptions}
          />
          <Input
            label="PIN Code"
            isRequired
            value={formData.presentPincode}
            onChange={(v) => updateField("presentPincode", v)}
            error={errors.presentPincode}
          />
        </div>

        <h3 className="admission-section-title">Permanent Address</h3>
        <label className="admission-inline-check">
          <input
            type="checkbox"
            checked={formData.sameAsPresent}
            onChange={(e) => {
              const checked = e.target.checked;
              setFormData((prev) => ({
                ...prev,
                sameAsPresent: checked,
                ...(checked
                  ? {
                      permanentAddress: prev.presentAddress,
                      permanentCity: prev.presentCity,
                      permanentState: prev.presentState,
                      permanentPincode: prev.presentPincode,
                    }
                  : {}),
              }));
            }}
          />
          Same as present address
        </label>

        <div className="admission-grid admission-grid--3">
          <TextArea
            className="admission-grid__full"
            label="Permanent Address"
            value={formData.permanentAddress}
            onChange={(v) => updateField("permanentAddress", v)}
            error={errors.permanentAddress}
            disabled={formData.sameAsPresent}
          />
          {!formData.sameAsPresent ? (
            <>
              <Input label="City" value={formData.permanentCity} onChange={(v) => updateField("permanentCity", v)} error={errors.permanentCity} />
              <CustomListInput
                label="State"
                type="select"
                singleSelect
                value={formData.permanentState}
                onChange={(v) => updateField("permanentState", v)}
                options={stateOptions}
              />
              <Input
                label="PIN Code"
                value={formData.permanentPincode}
                onChange={(v) => updateField("permanentPincode", v)}
                error={errors.permanentPincode}
              />
            </>
          ) : null}
        </div>

        <h3 className="admission-section-title">Transport Information</h3>
        <div className="admission-radio-row">
          <span>Transport Required *</span>
          <label>
            <input
              type="radio"
              name="transportRequired"
              checked={formData.transportRequired === "Yes"}
              onChange={() => updateField("transportRequired", "Yes")}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="transportRequired"
              checked={formData.transportRequired === "No"}
              onChange={() => updateField("transportRequired", "No")}
            />
            No
          </label>
        </div>
        {errors.transportRequired ? <p className="admission-error">{errors.transportRequired}</p> : null}

        {formData.transportRequired === "Yes" ? (
          <div className="admission-grid admission-grid--2">
            <Input label="Pickup Point" value={formData.pickupPoint} onChange={(v) => updateField("pickupPoint", v)} error={errors.pickupPoint} />
            <Input
              label="Drop Point"
              value={formData.sameAsPickup ? formData.pickupPoint : formData.dropPoint}
              onChange={(v) => updateField("dropPoint", v)}
              error={errors.dropPoint}
              disabled={formData.sameAsPickup}
            />
            <label className="admission-inline-check">
              <input
                type="checkbox"
                checked={formData.sameAsPickup}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setFormData((prev) => ({
                    ...prev,
                    sameAsPickup: checked,
                    dropPoint: checked ? prev.pickupPoint : prev.dropPoint,
                  }));
                }}
              />
              Same as pickup point
            </label>
          </div>
        ) : null}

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
