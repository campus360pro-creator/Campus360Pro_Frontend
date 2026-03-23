import React, { useState } from "react";
import {
  BarChart3,
  Calendar,
  GraduationCap,
  FileText,
  TrendingUp,
  Users,
  Eye,
  Edit2,
  Trash2,
  Download,
  Plus,
  Search,
  Filter,
  Bell,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useOutletContext } from 'react-router-dom';
import "./style.scss";

// Mock data - in a real app, this would come from an API or state management
const mockGradesTabData = {
  studentGrades: [
    {
      name: "Alice Johnson",
      id: "STU001",
      math: "95%",
      physics: "88%",
      chemistry: "92%",
      gpa: 3.92,
      rank: "#1",
    },
    {
      name: "Bob Smith",
      id: "STU002",
      math: "87%",
      physics: "91%",
      chemistry: "85%",
      gpa: 3.77,
      rank: "#2",
    },
    {
      name: "Carol Davis",
      id: "STU003",
      math: "78%",
      physics: "82%",
      chemistry: "88%",
      gpa: 3.49,
      rank: "#3",
    }
  ],
  gradeDistribution: [
    { grade: "A (90-100%)", percentage: 75 },
    { grade: "B (80-89%)", percentage: 50 },
    { grade: "C (70-79%)", percentage: 25 },
    { grade: "D (60-69%)", percentage: 8 }
  ]
};

export default function GradesTab() {
  const context = useOutletContext();
  const gradesData = context?.mockGradesData?.grades || mockGradesTabData;
  const studentGrades = gradesData.studentGrades || [];
  const gradeDistribution = gradesData.gradeDistribution || [];
  const [showGradeDialog, setShowGradeDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [gradeFormat, setGradeFormat] = useState("Percentage");

  return (
    <div className="grades">
      {showGradeDialog && (
        <div
          className="grade-dialog-overlay"
          onClick={() => setShowGradeDialog(false)}
        >
          <div className="grade-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="grade-dialog__header">
              <div>
                <h3 className="grade-dialog__title">Enter Student Grades</h3>
                <p className="grade-dialog__subtitle">
                  Input grades for the selected examination
                </p>
              </div>
              <button
                className="grade-dialog__close"
                onClick={() => setShowGradeDialog(false)}
              >
                ×
              </button>
            </div>

            <div className="grade-dialog__body">
              <div className="grade-dialog__filters">
                <div className="grade-dialog__field">
                  <label className="grade-dialog__label">Subject</label>
                  <select className="grade-dialog__select">
                    <option>Mathematics</option>
                    <option>Physics</option>
                    <option>Chemistry</option>
                  </select>
                </div>
                <div className="grade-dialog__field">
                  <label className="grade-dialog__label">Exam Date</label>
                  <select className="grade-dialog__select">
                    <option>Select exam</option>
                    <option>2024-01-15</option>
                    <option>2024-01-16</option>
                  </select>
                </div>
              </div>

              <div className="grade-dialog__table">
                <div className="grade-dialog__table-header">
                  <div className="grade-dialog__table-cell grade-dialog__table-cell--student">
                    Student
                  </div>
                  <div className="grade-dialog__table-cell grade-dialog__table-cell--grade">
                    Grade
                  </div>
                  <div className="grade-dialog__table-cell grade-dialog__table-cell--comments">
                    Comments
                  </div>
                </div>
                <div className="grade-dialog__table-body">
                  {studentGrades.map((student, idx) => (
                    <div key={idx} className="grade-dialog__table-row">
                      <div className="grade-dialog__table-cell grade-dialog__table-cell--student">
                        <div className="grade-dialog__student">
                          <span className="grade-dialog__student-name">
                            {student.name}
                          </span>
                          <span className="grade-dialog__student-id">
                            {student.id}
                          </span>
                        </div>
                      </div>
                      <div className="grade-dialog__table-cell grade-dialog__table-cell--grade">
                        <input
                          type="text"
                          className="grade-dialog__input"
                          placeholder="0-100"
                        />
                      </div>
                      <div className="grade-dialog__table-cell grade-dialog__table-cell--comments">
                        <input
                          type="text"
                          className="grade-dialog__input"
                          placeholder="Optional comments"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grade-dialog__footer">
              <button className="btn btn--primary">Save Grades</button>
            </div>
          </div>
        </div>
      )}

      <div className="grades__header">
        <div>
          <h2 className="grades__title">Grade Management</h2>
          <p className="grades__subtitle">Enter and manage student grades</p>
        </div>
        <div className="grades__actions">
          <select
            className="select-input"
            value={gradeFormat}
            onChange={(e) => setGradeFormat(e.target.value)}
          >
            <option>Percentage</option>
            <option>Letter Grade</option>
            <option>GPA</option>
          </select>
          <button
            className="btn btn--primary"
            onClick={() => setShowGradeDialog(true)}
          >
            <Plus size={18} />
            Enter Grades
          </button>
        </div>
      </div>

      <div className="grades__content">
        <div className="grades-section">
          <div className="grades-section__header">
            <h3 className="grades-section__title">Student Grades</h3>
            <div className="search-filter">
              <div className="search-input">
                <Search size={18} className="search-input__icon" />
                <input
                  type="text"
                  className="search-input__field"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="icon-btn icon-btn--outlined">
                <Filter size={18} />
              </button>
            </div>
          </div>

          <div className="grades-table-wrapper">
            <div className="grades-table">
              <div className="grades-table__header">
                <div className="grades-table__cell grades-table__cell--student">
                  Student
                </div>
                <div className="grades-table__cell grades-table__cell--subject">
                  Math
                </div>
                <div className="grades-table__cell grades-table__cell--subject">
                  Physics
                </div>
                <div className="grades-table__cell grades-table__cell--subject">
                  Chemistry
                </div>
                <div className="grades-table__cell grades-table__cell--gpa">
                  GPA
                </div>
                <div className="grades-table__cell grades-table__cell--rank">
                  Rank
                </div>
                <div className="grades-table__cell grades-table__cell--actions">
                  Actions
                </div>
              </div>

              <div className="grades-table__body">
                {studentGrades.map((student, idx) => (
                  <div key={idx} className="grades-table__row">
                    <div className="grades-table__cell grades-table__cell--student">
                      <div className="student-info">
                        <span className="student-info__name">
                          {student.name}
                        </span>
                        <span className="student-info__id">{student.id}</span>
                      </div>
                    </div>
                    <div className="grades-table__cell grades-table__cell--subject">
                      {student.math}
                    </div>
                    <div className="grades-table__cell grades-table__cell--subject">
                      {student.physics}
                    </div>
                    <div className="grades-table__cell grades-table__cell--subject">
                      {student.chemistry}
                    </div>
                    <div className="grades-table__cell grades-table__cell--gpa">
                      {student.gpa}
                    </div>
                    <div className="grades-table__cell grades-table__cell--rank">
                      {student.rank}
                    </div>
                    <div className="grades-table__cell grades-table__cell--actions">
                      <button className="icon-btn">
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grades-sidebar">
          <div className="sidebar-card">
            <h3 className="sidebar-card__title">Grade Distribution</h3>
            <div className="distribution-list">
              {gradeDistribution.map((item, idx) => (
                <div key={idx} className="distribution-item">
                  <div className="distribution-item__header">
                    <span className="distribution-item__grade">
                      {item.grade}
                    </span>
                    <span className="distribution-item__percentage">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="distribution-item__bar">
                    <div
                      className="distribution-item__fill"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <h3 className="sidebar-card__title">Quick Actions</h3>
            <div className="quick-actions">
              <button className="quick-action">
                <Bell size={18} />
                <span>Send Grade Notifications</span>
              </button>
              <button className="quick-action">
                <FileSpreadsheet size={18} />
                <span>Generate Report Cards</span>
              </button>
              <button className="quick-action">
                <CheckCircle size={18} />
                <span>Validate All Grades</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
