import { useState, useEffect, useMemo } from "react";
import { Avatar } from "@mui/material";
import EditableField from "../EditableField";
import ProfileCard from "../ProfileCard";
import "./style.scss";

function computeGradeFromScore(score) {
  if (score >= 95) return "A+";
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  return "D";
}

export default function StudentDetailModal({
  studentData,
  status = "Active",
  title = "Student Records",
  subtitle = "Complete student information overview",
  // footerText = "Built with React 18, Vite, SCSS",
  onDataChange,
  selectOptions = {
    standing: ["Pass", "Probation", "Fail"],
    promotion: ["Yes", "No", "Pending"],
    gender: ["Male", "Female", "Other"],
    docsVerified: ["Yes", "No", "Pending"],
  },
  currencySymbol = "₹",
}) {
  const [data, setData] = useState(studentData);
  const [editMode, setEditMode] = useState(false);
  const [sectionEdits, setSectionEdits] = useState({});

  // Update local state when prop changes
  useEffect(() => {
    if (studentData) {
      setData(studentData);
    }
  }, [studentData]);

  function handleDataChange(updatedData) {
    setData(updatedData);
    if (onDataChange) {
      onDataChange(updatedData);
    }
  }

  function updateField(path, value) {
    const updated = { ...data };
    const keys = path.split(".");
    let current = updated;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]] = { ...current[keys[i]] };
    }
    current[keys[keys.length - 1]] = value;
    handleDataChange(updated);
  }

  function toggleSectionEdit(section) {
    setSectionEdits((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function updateSubjectDraft(index, key, value) {
    setData((prev) => {
      const clone = structuredClone(prev);
      const subj = clone.academic.subjects[index];
      if (subj) {
        if (key === "score") {
          const numScore = Number(value);
          subj.score = numScore;
          subj.grade = computeGradeFromScore(numScore);
        } else {
          subj[key] = value;
        }
      }
      handleDataChange(clone);
      return clone;
    });
  }

  function updateGuardian(index, field, value) {
    setData((prev) => {
      const clone = structuredClone(prev);
      if (clone.guardians[index]) {
        clone.guardians[index][field] = value;
      }
      handleDataChange(clone);
      return clone;
    });
  }

  const attendancePct = useMemo(() => {
    const totalDays =
      data.attendance.present + data.attendance.absent + data.attendance.leave;
    if (!totalDays) return 0;
    return Math.round((data.attendance.present / totalDays) * 100);
  }, [data.attendance]);

  return (
    <div className="student-detail-modal">
      <header className="student-detail-modal__header">
        <div className="student-detail-modal__header-container">
          <div className="student-detail-modal__header-left">
            <Avatar
              className="student-detail-modal__header-logo"
              sx={{
                bgcolor: "white",
                color: "#ef4444",
                fontWeight: "bold",
                fontSize: "0.85rem",
                width: "1.9rem",
                height: "1.9rem",
                "@media (max-width: 425px)": {
                  width: "1.7rem",
                  height: "1.7rem",
                  fontSize: "0.78rem",
                },
                "@media (max-width: 375px)": {
                  width: "1.6rem",
                  height: "1.6rem",
                  fontSize: "0.75rem",
                },
                "@media (max-width: 320px)": {
                  width: "1.55rem",
                  height: "1.55rem",
                  fontSize: "0.72rem",
                },
              }}
            >
              {data.personal.name.charAt(0)}
            </Avatar>
            <div className="student-detail-modal__header-info">
              <div className="student-detail-modal__header-id" style={{fontSize: "0.9rem"}}>
                ID:{" "}
                <span className="student-detail-modal__header-value">
                  {data.id}
                </span>{" "}
                | Roll:{" "}
                <span className="student-detail-modal__header-value">
                  {data.roll}
                </span>
              </div>
              <div className="student-detail-modal__header-name"
              style={{fontSize: "1.3rem", fontWeight: "600"}}>
                {data.personal.name}
              </div>
            </div>
          </div>

          <div className="student-detail-modal__header-right">
            <div className="student-detail-modal__header-badge">{status}</div>
            <button
              onClick={() => {
                if (editMode) {
                  setSectionEdits({});
                }
                setEditMode(!editMode);
              }}
              className="student-detail-modal__header-edit-btn"
            >
              {editMode ? "Done" : "Edit Mode"}
            </button>
          </div>
        </div>
      </header>

      <main className="student-detail-modal__main">
        <div className="student-detail-modal__content">
          <div className="student-detail-modal__content-header">
            <div className="student-detail-modal__content-header-wrapper">
              <div>
                <h2 className="student-detail-modal__content-header-title">
                  {title}
                </h2>
                <p className="student-detail-modal__content-header-subtitle">
                  {subtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="student-detail-modal__cards-grid">
            {editMode && (
              <ProfileCard
                title="Header Details"
                editButton={
                  editMode && (
                    <button
                      onClick={() => toggleSectionEdit("header")}
                      className="profile-card__edit-btn"
                    >
                      {sectionEdits.header ? "Save" : "Edit"}
                    </button>
                  )
                }
              >
                <div className="info-section">
                  <div className="info-row">
                    <div className="info-row__label">Student ID</div>
                    <div className="info-row__value">
                      <EditableField
                        enabled={!!sectionEdits.header}
                        value={data.id}
                        onChange={(v) => {
                          const updated = { ...data, id: v };
                          handleDataChange(updated);
                        }}
                      />
                    </div>
                  </div>

                  <div className="info-row">
                    <div className="info-row__label">Roll Number</div>
                    <div className="info-row__value">
                      <EditableField
                        enabled={!!sectionEdits.header}
                        value={data.roll}
                        onChange={(v) => {
                          const updated = { ...data, roll: v };
                          handleDataChange(updated);
                        }}
                      />
                    </div>
                  </div>

                  <div className="info-row">
                    <div className="info-row__label">Student Name</div>
                    <div className="info-row__value">
                      <EditableField
                        enabled={!!sectionEdits.header}
                        value={data.personal.name}
                        onChange={(v) => {
                          const updated = {
                            ...data,
                            personal: { ...data.personal, name: v },
                          };
                          handleDataChange(updated);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </ProfileCard>
            )}

            <ProfileCard
              title="Academic Information"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("academic")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.academic ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Current GPA</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.academic}
                      value={data.academic.gpa}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          academic: { ...data.academic, gpa: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Standing</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.academic}
                      type="select"
                      options={selectOptions.standing}
                      value={data.academic.standing}
                      onChange={(v) =>
                        setData((prev) => {
                          const updated = {
                            ...prev,
                            academic: { ...prev.academic, standing: v },
                          };
                          handleDataChange(updated);
                          return updated;
                        })
                      }
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Promotion</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.academic}
                      type="select"
                      options={selectOptions.promotion}
                      value={data.academic.promotionEligible}
                      onChange={(v) =>
                        setData((prev) => {
                          const updated = {
                            ...prev,
                            academic: {
                              ...prev.academic,
                              promotionEligible: v,
                            },
                          };
                          handleDataChange(updated);
                          return updated;
                        })
                      }
                    />
                  </div>
                </div>

                <div className="subjects-list">
                  <div className="subjects-list__label">SUBJECTS</div>
                  <div className="subjects-list__grid">
                    {data.academic.subjects.map((subj, idx) => (
                      <div key={idx} className="subject-card">
                        <div className="subject-card__name">
                          <EditableField
                            enabled={!!sectionEdits.academic}
                            value={subj.name}
                            onChange={(v) => updateSubjectDraft(idx, "name", v)}
                          />
                        </div>
                        <div className="subject-card__details">
                          <div className="subject-card__marks">
                            <span className="subject-card__label">Marks:</span>
                            <EditableField
                              enabled={!!sectionEdits.academic}
                              type="number"
                              value={String(subj.score)}
                              onChange={(v) =>
                                updateSubjectDraft(idx, "score", v)
                              }
                            />
                          </div>
                          <div className="subject-card__grade">
                            <span className="subject-card__label">Grade:</span>
                            <EditableField
                              enabled={!!sectionEdits.academic}
                              value={subj.grade}
                              onChange={(v) =>
                                updateSubjectDraft(idx, "grade", v)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Personal Information"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("personal")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.personal ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Gender</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      type="select"
                      options={selectOptions.gender}
                      value={data.personal.gender}
                      onChange={(v) =>
                        setData((prev) => {
                          const updated = {
                            ...prev,
                            personal: { ...prev.personal, gender: v },
                          };
                          handleDataChange(updated);
                          return updated;
                        })
                      }
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Date of Birth</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      type="date"
                      value={data.personal.dob}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          personal: { ...data.personal, dob: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Blood Group</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      value={data.personal.blood}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          personal: { ...data.personal, blood: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Height</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      value={data.personal.height}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          personal: { ...data.personal, height: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Weight</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      value={data.personal.weight}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          personal: { ...data.personal, weight: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Address</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      type="textarea"
                      value={data.personal.address}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          personal: { ...data.personal, address: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Course</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.personal}
                      value={data.personal.course}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          personal: { ...data.personal, course: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Attendance & Discipline"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("attendance")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.attendance ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Attendance</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.attendance}
                      value={`${attendancePct}%`}
                      onChange={() => {}}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Total Days</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.attendance}
                      type="number"
                      value={String(data.attendance.total)}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          attendance: { ...data.attendance, total: Number(v) },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Present Days</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.attendance}
                      type="number"
                      value={String(data.attendance.present)}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          attendance: {
                            ...data.attendance,
                            present: Number(v),
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Absent Days</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.attendance}
                      type="number"
                      value={String(data.attendance.absent)}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          attendance: { ...data.attendance, absent: Number(v) },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Financial Information"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("financial")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.financial ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Total Fee</div>
                  <div className="info-row__value">
                    {!sectionEdits.financial ? (
                      <span>
                        {currencySymbol}
                        {data.financial.totalFee.toLocaleString("en-IN")}
                      </span>
                    ) : (
                      <div className="financial-input-wrapper">
                        <span className="financial-currency">
                          {currencySymbol}
                        </span>
                        <EditableField
                          enabled={true}
                          type="number"
                          value={String(data.financial.totalFee)}
                          onChange={(v) => {
                            const numValue = v.replace(/[^0-9]/g, "");
                            if (numValue === "") {
                              const updated = {
                                ...data,
                                financial: { ...data.financial, totalFee: 0 },
                              };
                              handleDataChange(updated);
                            } else {
                              const updated = {
                                ...data,
                                financial: {
                                  ...data.financial,
                                  totalFee: Number(numValue),
                                },
                              };
                              handleDataChange(updated);
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Paid Amount</div>
                  <div className="info-row__value">
                    {!sectionEdits.financial ? (
                      <span>
                        {currencySymbol}
                        {data.financial.paid.toLocaleString("en-IN")}
                      </span>
                    ) : (
                      <div className="financial-input-wrapper">
                        <span className="financial-currency">
                          {currencySymbol}
                        </span>
                        <EditableField
                          enabled={true}
                          type="number"
                          value={String(data.financial.paid)}
                          onChange={(v) => {
                            const numValue = v.replace(/[^0-9]/g, "");
                            if (numValue === "") {
                              const updated = {
                                ...data,
                                financial: { ...data.financial, paid: 0 },
                              };
                              handleDataChange(updated);
                            } else {
                              const updated = {
                                ...data,
                                financial: {
                                  ...data.financial,
                                  paid: Number(numValue),
                                },
                              };
                              handleDataChange(updated);
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Outstanding</div>
                  <div className="info-row__value">
                    {!sectionEdits.financial ? (
                      <span>
                        {currencySymbol}
                        {data.financial.outstanding.toLocaleString("en-IN")}
                      </span>
                    ) : (
                      <div className="financial-input-wrapper">
                        <span className="financial-currency">
                          {currencySymbol}
                        </span>
                        <EditableField
                          enabled={true}
                          type="number"
                          value={String(data.financial.outstanding)}
                          onChange={(v) => {
                            const numValue = v.replace(/[^0-9]/g, "");
                            if (numValue === "") {
                              const updated = {
                                ...data,
                                financial: {
                                  ...data.financial,
                                  outstanding: 0,
                                },
                              };
                              handleDataChange(updated);
                            } else {
                              const updated = {
                                ...data,
                                financial: {
                                  ...data.financial,
                                  outstanding: Number(numValue),
                                },
                              };
                              handleDataChange(updated);
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Scholarship</div>
                  <div className="info-row__value">
                    {!sectionEdits.financial ? (
                      <span>
                        {currencySymbol}
                        {data.financial.scholarship.toLocaleString("en-IN")}
                      </span>
                    ) : (
                      <div className="financial-input-wrapper">
                        <span className="financial-currency">
                          {currencySymbol}
                        </span>
                        <EditableField
                          enabled={true}
                          type="number"
                          value={String(data.financial.scholarship)}
                          onChange={(v) => {
                            const numValue = v.replace(/[^0-9]/g, "");
                            if (numValue === "") {
                              const updated = {
                                ...data,
                                financial: {
                                  ...data.financial,
                                  scholarship: 0,
                                },
                              };
                              handleDataChange(updated);
                            } else {
                              const updated = {
                                ...data,
                                financial: {
                                  ...data.financial,
                                  scholarship: Number(numValue),
                                },
                              };
                              handleDataChange(updated);
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Transport</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.financial}
                      value={data.financial.transport}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          financial: { ...data.financial, transport: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Guardians"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("guardians")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.guardians ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="guardians-section">
                <div className="table-wrapper">
                  <table className="guardians-table">
                    <thead>
                      <tr>
                        <th>Field</th>
                        <th>Father</th>
                        <th>Mother</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td data-label="Field">Name</td>
                        {data.guardians[0] && (
                          <td data-label="Father">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              value={data.guardians[0].name}
                              onChange={(v) => updateGuardian(0, "name", v)}
                            />
                          </td>
                        )}
                        {data.guardians[1] && (
                          <td data-label="Mother">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              value={data.guardians[1].name}
                              onChange={(v) => updateGuardian(1, "name", v)}
                            />
                          </td>
                        )}
                      </tr>
                      <tr>
                        <td data-label="Field">Occupation</td>
                        {data.guardians[0] && (
                          <td data-label="Father">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              value={data.guardians[0].occupation}
                              onChange={(v) =>
                                updateGuardian(0, "occupation", v)
                              }
                            />
                          </td>
                        )}
                        {data.guardians[1] && (
                          <td data-label="Mother">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              value={data.guardians[1].occupation}
                              onChange={(v) =>
                                updateGuardian(1, "occupation", v)
                              }
                            />
                          </td>
                        )}
                      </tr>
                      <tr>
                        <td data-label="Field">Phone</td>
                        {data.guardians[0] && (
                          <td data-label="Father">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              value={data.guardians[0].phone}
                              onChange={(v) => updateGuardian(0, "phone", v)}
                            />
                          </td>
                        )}
                        {data.guardians[1] && (
                          <td data-label="Mother">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              value={data.guardians[1].phone}
                              onChange={(v) => updateGuardian(1, "phone", v)}
                            />
                          </td>
                        )}
                      </tr>
                      <tr>
                        <td data-label="Field">Email</td>
                        {data.guardians[0] && (
                          <td data-label="Father">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              type="text"
                              value={data.guardians[0].email}
                              onChange={(v) => updateGuardian(0, "email", v)}
                            />
                          </td>
                        )}
                        {data.guardians[1] && (
                          <td data-label="Mother">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              type="text"
                              value={data.guardians[1].email}
                              onChange={(v) => updateGuardian(1, "email", v)}
                            />
                          </td>
                        )}
                      </tr>
                      <tr>
                        <td data-label="Field">Income</td>
                        {data.guardians[0] && (
                          <td data-label="Father">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              type="number"
                              value={String(data.guardians[0].income)}
                              onChange={(v) =>
                                updateGuardian(0, "income", Number(v))
                              }
                            />
                          </td>
                        )}
                        {data.guardians[1] && (
                          <td data-label="Mother">
                            <EditableField
                              enabled={!!sectionEdits.guardians}
                              type="number"
                              value={String(data.guardians[1].income)}
                              onChange={(v) =>
                                updateGuardian(1, "income", Number(v))
                              }
                            />
                          </td>
                        )}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Health & Safety"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("health")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.health ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Conditions</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.health}
                      value={data.health.conditions}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          health: { ...data.health, conditions: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Allergies</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.health}
                      value={data.health.allergies}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          health: { ...data.health, allergies: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Vaccination</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.health}
                      value={data.health.vaccination}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          health: { ...data.health, vaccination: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Administrative Details"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("administrative")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.administrative ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Admission Date</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.administrative}
                      type="date"
                      value={data.administrative.admissionDate}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          administrative: {
                            ...data.administrative,
                            admissionDate: v,
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Transport</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.administrative}
                      value={data.administrative.transport}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          administrative: {
                            ...data.administrative,
                            transport: v,
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Hostel Status</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.administrative}
                      value={data.administrative.hostel}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          administrative: { ...data.administrative, hostel: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Docs Verified</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.administrative}
                      type="select"
                      options={selectOptions.docsVerified}
                      value={data.administrative.docsVerified}
                      onChange={(v) =>
                        setData((prev) => {
                          const updated = {
                            ...prev,
                            administrative: {
                              ...prev.administrative,
                              docsVerified: v,
                            },
                          };
                          handleDataChange(updated);
                          return updated;
                        })
                      }
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Previous School</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.administrative}
                      value={data.administrative.previousSchool}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          administrative: {
                            ...data.administrative,
                            previousSchool: v,
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Extracurricular Activities"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("extracurricular")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.extracurricular ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Sports</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.extracurricular}
                      value={data.extracurricular.sports}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          extracurricular: {
                            ...data.extracurricular,
                            sports: v,
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Clubs</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.extracurricular}
                      value={data.extracurricular.clubs}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          extracurricular: {
                            ...data.extracurricular,
                            clubs: v,
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Achievements</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.extracurricular}
                      type="textarea"
                      value={data.extracurricular.achievements}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          extracurricular: {
                            ...data.extracurricular,
                            achievements: v,
                          },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>

            <ProfileCard
              title="Emergency Contacts"
              editButton={
                editMode && (
                  <button
                    onClick={() => toggleSectionEdit("emergency")}
                    className="profile-card__edit-btn"
                  >
                    {sectionEdits.emergency ? "Save" : "Edit"}
                  </button>
                )
              }
            >
              <div className="info-section">
                <div className="info-row">
                  <div className="info-row__label">Primary Contact</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.emergency}
                      value={data.emergency.primary}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          emergency: { ...data.emergency, primary: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Primary Phone</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.emergency}
                      value={data.emergency.primaryPhone}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          emergency: { ...data.emergency, primaryPhone: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Secondary Contact</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.emergency}
                      value={data.emergency.secondary}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          emergency: { ...data.emergency, secondary: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row__label">Secondary Phone</div>
                  <div className="info-row__value">
                    <EditableField
                      enabled={!!sectionEdits.emergency}
                      value={data.emergency.secondaryPhone}
                      onChange={(v) => {
                        const updated = {
                          ...data,
                          emergency: { ...data.emergency, secondaryPhone: v },
                        };
                        handleDataChange(updated);
                      }}
                    />
                  </div>
                </div>
              </div>
            </ProfileCard>
          </div>
        </div>
      </main>

      {/* <footer className="student-detail-modal__footer">{footerText}</footer> */}
    </div>
  );
}

//before rishik code
// import React from 'react'
// import './style.scss'

// export default function StudentDetailModal({ open, student, onClose }) {
//   if (!open || !student) return null

//   return (
//     <div className="student-modal" role="dialog" aria-modal="true">
//       <div className="student-modal__backdrop" onClick={onClose} />
//       <div className="student-modal__panel">
//         <div className="student-modal__header">
//           <h3 className="student-modal__title">Student Details</h3>
//           <button className="student-modal__close" onClick={onClose}>✕</button>
//         </div>

//         <div className="student-modal__body">
//           <div style={{textAlign:'center', padding:'10px 0 6px 0'}}>
//             <div style={{width:72,height:72,borderRadius:'50%',margin:'0 auto 10px auto',display:'grid',placeItems:'center',background:'#e0e7ff',color:'#3730a3',fontWeight:700,fontSize:22}}>
//               {student.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
//             </div>
//             <div style={{fontWeight:700,fontSize:18,color:'#111827'}}>{student.name}</div>
//             <div style={{fontSize:12,color:'#6b7280'}}>{student.admissionDate}</div>
//           </div>

//           <div className="student-modal__section">
//             <h4 className="student-modal__section-title">Profile</h4>
//             <div className="student-modal__grid">
//               <div className="student-modal__row"><span className="student-modal__row-label">Roll No.</span><span className="student-modal__row-value">{student.roll}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Gender</span><span className="student-modal__row-value">{student.gender}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">DOB</span><span className="student-modal__row-value">{student.dob}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Category</span><span className="student-modal__row-value">{student.category}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Status</span><span className="student-modal__row-value">{student.status}</span></div>
//             </div>
//           </div>

//           <div className="student-modal__section">
//             <h4 className="student-modal__section-title">Academic</h4>
//             <div className="student-modal__grid">
//               <div className="student-modal__row"><span className="student-modal__row-label">Class</span><span className="student-modal__row-value">{student.className}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Section</span><span className="student-modal__row-value">{student.section}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Admission No.</span><span className="student-modal__row-value">{student.admissionNo}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Admission Date</span><span className="student-modal__row-value">{student.admissionDate}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Attendance</span><span className="student-modal__row-value">{student.attendance}%</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Last Exam Score</span><span className="student-modal__row-value">{student.lastExamScore}%</span></div>
//             </div>
//           </div>

//           <div className="student-modal__section">
//             <h4 className="student-modal__section-title">Guardian & Contact</h4>
//             <div className="student-modal__grid">
//               <div className="student-modal__row"><span className="student-modal__row-label">Guardian</span><span className="student-modal__row-value">{student.guardian}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Relation</span><span className="student-modal__row-value">{student.guardianRelation}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Phone</span><span className="student-modal__row-value">{student.phone}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Email</span><span className="student-modal__row-value">{student.email}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Address</span><span className="student-modal__row-value">{student.address}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Emergency Contact</span><span className="student-modal__row-value">{student.emergencyContact}</span></div>
//             </div>
//           </div>

//           <div className="student-modal__section">
//             <h4 className="student-modal__section-title">Fees & Documents</h4>
//             <div className="student-modal__grid">
//               <div className="student-modal__row"><span className="student-modal__row-label">Fee Status</span><span className="student-modal__row-value">{student.feeStatus}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Pending Amount</span><span className="student-modal__row-value">{student.pendingAmount}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Scholarship</span><span className="student-modal__row-value">{student.scholarship}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Transport</span><span className="student-modal__row-value">{student.transport}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Docs</span><span className="student-modal__row-value">{student.documents}</span></div>
//               <div className="student-modal__row"><span className="student-modal__row-label">Health Notes</span><span className="student-modal__row-value">{student.healthNotes}</span></div>
//             </div>
//           </div>
//         </div>

//         <div className="student-modal__footer">
//           <div style={{display:'flex',gap:8}}>
//             <button className="student-modal__btn student-modal__btn--secondary">Deactivate</button>
//             <button className="student-modal__btn student-modal__btn--secondary">Promote</button>
//           </div>
//           <div style={{display:'flex',gap:8}}>
//             <button className="student-modal__btn student-modal__btn--secondary" onClick={onClose}>Close</button>
//             <button className="student-modal__btn student-modal__btn--primary">Generate Report</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
