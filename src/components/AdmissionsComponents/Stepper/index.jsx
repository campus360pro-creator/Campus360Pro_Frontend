import React from "react";
import "./style.scss";

const Stepper = ({ currentStep = 1, totalSteps = 6 }) => {
  const steps = [
    {
      id: 1,
      title: "Student Information",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-user-round-icon lucide-user-round"
        >
          <circle cx="12" cy="8" r="5" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      ),
      status:
        currentStep === 1
          ? "active"
          : currentStep > 1
          ? "completed"
          : "pending",
    },
    {
      id: 2,
      title: "Academic Information",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-graduation-cap-icon lucide-graduation-cap"
        >
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      ),
      status:
        currentStep === 2
          ? "active"
          : currentStep > 2
          ? "completed"
          : "pending",
    },
    {
      id: 3,
      title: "Guardian Information",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-users-icon lucide-users"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <circle cx="9" cy="7" r="4" />
        </svg>
      ),
      status:
        currentStep === 3
          ? "active"
          : currentStep > 3
          ? "completed"
          : "pending",
    },
    {
      id: 4,
      title: "Address Information",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-map-pin-pen-icon lucide-map-pin-pen"
        >
          <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468" />
          <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
          <circle cx="10" cy="10" r="3" />
        </svg>
      ),
      status:
        currentStep === 4
          ? "active"
          : currentStep > 4
          ? "completed"
          : "pending",
    },
    {
      id: 5,
      title: "Fee & Documents",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-newspaper-icon lucide-newspaper"
        >
          <path d="M15 18h-5" />
          <path d="M18 14h-8" />
          <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
          <rect width="8" height="4" x="10" y="6" rx="1" />
        </svg>
      ),
      status:
        currentStep === 5
          ? "active"
          : currentStep > 5
          ? "completed"
          : "pending",
    },
    {
      id: 6,
      title: "Review & Submit",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-square-check-icon lucide-square-check"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      status: currentStep === 6 ? "active" : "pending",
    },
  ];

  return (
    <div className="stepper">
      <div className="stepper__header">
        <h1>Student Admission Application</h1>
      </div>
      <div className="stepper__progress-bar">
        <div
          className="stepper__progress-fill"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
      <div className="stepper__steps">
        {steps.map((step, index) => {
          return (
            <div
              key={step.id}
              className={`stepper__step stepper__step--${step.status}`}
            >
              <div className="stepper__step-icon">{step.icon}</div>
              <span className="stepper__step-title">{step.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stepper;
