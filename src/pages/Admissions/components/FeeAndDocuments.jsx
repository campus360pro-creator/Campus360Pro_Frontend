import { useMemo, useState } from "react";
import Input from "../../../components/Form/Input";
import Button from "../../../components/Form/Button";
import AdmissionsStepper from "./AdmissionsStepper";

const docLabels = {
  birthCertificate: "Birth Certificate",
  previousSchoolReport: "Previous School Report",
  addressProof: "Address Proof",
  transferCertificate: "Transfer Certificate",
  passportPhotos: "Passport Photos",
  medicalCertificate: "Medical Certificate",
};

const baseAmountByPlan = {
  "Tuition Only": 5000,
  "Tuition + Transport": 6500,
  "Tuition + Hostel": 12000,
};

export default function FeeAndDocuments({ initialValues = {}, onNext, onPrevious }) {
  const [formData, setFormData] = useState({
    feePlan: initialValues.feePlan || "Tuition Only",
    documents: {
      birthCertificate: initialValues.documents?.birthCertificate ?? true,
      previousSchoolReport: initialValues.documents?.previousSchoolReport ?? false,
      addressProof: initialValues.documents?.addressProof ?? false,
      transferCertificate: initialValues.documents?.transferCertificate ?? false,
      passportPhotos: initialValues.documents?.passportPhotos ?? false,
      medicalCertificate: initialValues.documents?.medicalCertificate ?? false,
    },
    uploadedFiles: initialValues.uploadedFiles || {},
    paymentMethod: initialValues.paymentMethod || "",
    initialPaymentAmount:
      initialValues.initialPaymentAmount || String(baseAmountByPlan[initialValues.feePlan || "Tuition Only"]),
    applyDiscount: initialValues.applyDiscount || false,
    discountType: initialValues.discountType || "percentage",
    discountValue: initialValues.discountValue || "",
  });
  const [errors, setErrors] = useState({});

  const totalAmount = useMemo(() => {
    const amount = parseFloat(formData.initialPaymentAmount) || 0;
    if (!formData.applyDiscount) return amount.toFixed(2);
    const discount = parseFloat(formData.discountValue) || 0;
    const finalAmount =
      formData.discountType === "percentage"
        ? amount - (amount * discount) / 100
        : amount - discount;
    return Math.max(0, finalAmount).toFixed(2);
  }, [formData]);

  const setField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.feePlan) nextErrors.feePlan = "Please select a fee plan";
    if (!formData.paymentMethod) nextErrors.paymentMethod = "Please select a payment method";
    if (!formData.initialPaymentAmount) nextErrors.initialPaymentAmount = "Initial payment amount is required";
    else if (Number.isNaN(parseFloat(formData.initialPaymentAmount)) || parseFloat(formData.initialPaymentAmount) <= 0) {
      nextErrors.initialPaymentAmount = "Please enter a valid payment amount";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <div className="admission-step">
      <AdmissionsStepper currentStep={5} />
      <div className="admission-card">
        <h2 className="admission-card__title">Fee & Documents</h2>

        <h3 className="admission-section-title">Fee Plan</h3>
        <div className="admission-radio-col">
          {Object.keys(baseAmountByPlan).map((plan) => (
            <label key={plan}>
              <input
                type="radio"
                name="feePlan"
                checked={formData.feePlan === plan}
                onChange={() =>
                  setFormData((prev) => ({
                    ...prev,
                    feePlan: plan,
                    initialPaymentAmount: String(baseAmountByPlan[plan]),
                  }))
                }
              />
              {plan}
            </label>
          ))}
        </div>
        {errors.feePlan ? <p className="admission-error">{errors.feePlan}</p> : null}

        <h3 className="admission-section-title">Document Checklist</h3>
        <div className="admission-docs">
          {Object.entries(docLabels).map(([key, label]) => (
            <div className="admission-docs__row" key={key}>
              <label className="admission-inline-check">
                <input
                  type="checkbox"
                  checked={!!formData.documents[key]}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      documents: { ...prev.documents, [key]: e.target.checked },
                    }))
                  }
                />
                {label}
              </label>
              <input
                type="file"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setFormData((prev) => ({
                    ...prev,
                    uploadedFiles: { ...prev.uploadedFiles, [key]: file ? { name: file.name, size: file.size } : null },
                  }));
                }}
              />
            </div>
          ))}
        </div>

        <h3 className="admission-section-title">Payment</h3>
        <div className="admission-grid admission-grid--2">
          <Input
            label="Initial Payment Amount (Rs)"
            isRequired
            value={formData.initialPaymentAmount}
            onChange={(v) => setField("initialPaymentAmount", v)}
            error={errors.initialPaymentAmount}
          />
          <div className="admission-radio-col">
            <span className="admission-label">Payment Method *</span>
            {["Cash", "Credit/Debit Card", "Online Transfer", "Bank Transfer"].map((method) => (
              <label key={method}>
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={formData.paymentMethod === method}
                  onChange={() => setField("paymentMethod", method)}
                />
                {method}
              </label>
            ))}
            {errors.paymentMethod ? <p className="admission-error">{errors.paymentMethod}</p> : null}
          </div>
        </div>

        <label className="admission-inline-check">
          <input
            type="checkbox"
            checked={formData.applyDiscount}
            onChange={(e) => setField("applyDiscount", e.target.checked)}
          />
          Apply Discount
        </label>

        {formData.applyDiscount ? (
          <div className="admission-grid admission-grid--2">
            <div className="admission-radio-row">
              <label>
                <input
                  type="radio"
                  checked={formData.discountType === "percentage"}
                  onChange={() => setField("discountType", "percentage")}
                />
                Percentage (%)
              </label>
              <label>
                <input
                  type="radio"
                  checked={formData.discountType === "amount"}
                  onChange={() => setField("discountType", "amount")}
                />
                Fixed Amount (Rs)
              </label>
            </div>
            <Input
              label={formData.discountType === "percentage" ? "Discount (%)" : "Discount (Rs)"}
              type="number"
              value={formData.discountValue}
              onChange={(v) => setField("discountValue", v)}
            />
          </div>
        ) : null}

        <div className="admission-total">
          <span>Total Amount:</span>
          <strong>Rs {totalAmount}</strong>
        </div>

        <div className="admission-actions">
          <Button variant="outlined" colorType="primary" onClick={() => onPrevious?.({ ...formData, totalAmount })}>
            ← Previous
          </Button>
          <Button
            colorType="primary"
            onClick={() => {
              if (validate()) onNext?.({ ...formData, totalAmount });
            }}
          >
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
}
