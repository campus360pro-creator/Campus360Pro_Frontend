const STEP_LABELS = [
  "Student",
  "Academic",
  "Guardian",
  "Address",
  "Fee & Docs",
  "Review",
  "Success",
];

export default function AdmissionsStepper({ currentStep = 1 }) {
  return (
    <div className="admissions-stepper">
      {STEP_LABELS.map((label, index) => {
        const step = index + 1;
        const isDone = step < currentStep;
        const isActive = step === currentStep;
        return (
          <div className="admissions-stepper__item" key={label}>
            <div
              className={`admissions-stepper__dot ${
                isDone ? "admissions-stepper__dot--done" : ""
              } ${isActive ? "admissions-stepper__dot--active" : ""}`.trim()}
            >
              {step}
            </div>
            <span className="admissions-stepper__label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
