import React, { useState } from "react";
import "./style.scss";
import {
  Stepper,
  FormField,
  Select,
  Button,
} from "../../../components/AdmissionsComponents";

const StudentInformation = ({ initialValues = {}, onNext }) => {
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
  const [touched, setTouched] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate the field
    validateField(name, formData[name]);
  };

  const validateField = (fieldName, value) => {
    let error = "";

    switch (fieldName) {
      case "firstName":
        if (!value.trim()) {
          error = "First name is required";
        } else if (value.trim().length < 2) {
          error = "First name must be at least 2 characters";
        }
        break;
      case "lastName":
        if (!value.trim()) {
          error = "Last name is required";
        } else if (value.trim().length < 2) {
          error = "Last name must be at least 2 characters";
        }
        break;
      case "gender":
        if (!value) {
          error = "Gender is required";
        }
        break;
      case "dateOfBirth":
        if (!value) {
          error = "Date of birth is required";
        } else {
          const today = new Date();
          const birthDate = new Date(value);
          const age = today.getFullYear() - birthDate.getFullYear();
          if (age < 3 || age > 18) {
            error = "Age must be between 3 and 18 years";
          }
        }
        break;
      case "religion":
        if (value && value.trim().length < 2) {
          error = "Religion must be at least 2 characters";
        }
        break;
      case "previousSchool":
        if (value && value.trim().length < 2) {
          error = "Previous school name must be at least 2 characters";
        }
        break;
      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }));

    return error === "";
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Required fields validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
      isValid = false;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
      isValid = false;
    }

    if (!formData.gender) {
      newErrors.gender = "Gender is required";
      isValid = false;
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required";
      isValid = false;
    }

    // Additional validations
    if (formData.firstName.trim() && formData.firstName.trim().length < 2) {
      newErrors.firstName = "First name must be at least 2 characters";
      isValid = false;
    }

    if (formData.lastName.trim() && formData.lastName.trim().length < 2) {
      newErrors.lastName = "Last name must be at least 2 characters";
      isValid = false;
    }

    if (formData.dateOfBirth) {
      const today = new Date();
      const birthDate = new Date(formData.dateOfBirth);
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 3 || age > 18) {
        newErrors.dateOfBirth = "Age must be between 3 and 18 years";
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateForm()) {
      // Combine firstName and lastName into fullName for data passing
      const formDataWithFullName = {
        ...formData,
        fullName: `${formData.firstName} ${formData.lastName}`.trim(),
      };
      if (onNext) {
        onNext(formDataWithFullName);
      }
    } else {
      // Mark all fields as touched to show errors
      const allTouched = {};
      Object.keys(formData).forEach((key) => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
    }
  };

  return (
    <div className="student-information">
      <Stepper currentStep={1} />

      <div className="form-card">
        <div className="card-header">
          <h2>Student Information</h2>
        </div>

        <div className="form-content">
          <div className="form-columns">
            <div className="form-column form-column--left">
              <FormField
                id="firstName"
                name="firstName"
                label="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="Enter first name"
                required
                error={errors.firstName}
                touched={touched.firstName}
              />

              <FormField
                id="lastName"
                name="lastName"
                label="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="Enter last name"
                required
                error={errors.lastName}
                touched={touched.lastName}
              />

              <Select
                id="gender"
                name="gender"
                label="Gender"
                value={formData.gender}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                error={errors.gender}
                touched={touched.gender}
                options={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                ]}
              />

              <Select
                id="bloodGroup"
                name="bloodGroup"
                label="Blood Group"
                value={formData.bloodGroup}
                onChange={handleInputChange}
                options={[
                  { value: "A+", label: "A+" },
                  { value: "A-", label: "A-" },
                  { value: "B+", label: "B+" },
                  { value: "B-", label: "B-" },
                  { value: "O+", label: "O+" },
                  { value: "O-", label: "O-" },
                  { value: "AB+", label: "AB+" },
                  { value: "AB-", label: "AB-" },
                ]}
              />

              <Select
                id="nationality"
                name="nationality"
                label="Nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                options={[
                  { value: "India", label: "India" },
                  { value: "Other", label: "Other" },
                ]}
              />

              <Select
                id="academicYear"
                name="academicYear"
                label="Academic Year"
                value={formData.academicYear}
                onChange={handleInputChange}
                options={[
                  { value: "2024-25", label: "2024-25" },
                  { value: "2025-26", label: "2025-26" },
                ]}
              />
            </div>

            <div className="form-column form-column--right">
              <FormField
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                label="Date of Birth"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                error={errors.dateOfBirth}
                touched={touched.dateOfBirth}
              />

              <FormField
                id="religion"
                name="religion"
                label="Religion"
                value={formData.religion}
                onChange={handleInputChange}
                placeholder="Enter religion"
              />

              <FormField
                id="previousSchool"
                name="previousSchool"
                label="Previous School"
                value={formData.previousSchool}
                onChange={handleInputChange}
                placeholder="Enter previous school name"
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button variant="primary" onClick={handleNext}>
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudentInformation;
