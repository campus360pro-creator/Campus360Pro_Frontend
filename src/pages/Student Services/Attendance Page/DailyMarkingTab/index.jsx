import React, { useState } from "react";
import {
  Users,
  Bell,
  Download,
  Settings,
  Calendar,
  FileText,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Check,
  X,
  Clock,
} from "lucide-react";
import { useOutletContext } from 'react-router-dom';
import CalenderInput from '../../../../components/Form(MUI)/CalenderInput';
import "./style.scss";

// Mock data - in a real app, this would come from an API or state management
const mockDailyData = {
  studentsdata: [
    { id: 1, name: 'Alex Johnson', roll: '10A001', initials: 'AJ', attendance: 92 },
    { id: 2, name: 'Sarah Wilson', roll: '10A002', initials: 'SW', attendance: 96 },
    { id: 3, name: 'Mike Chen', roll: '10A003', initials: 'MC', attendance: 88 },
    { id: 4, name: 'Emma Davis', roll: '10A004', initials: 'ED', attendance: 94 },
    { id: 5, name: 'James Brown', roll: '10A005', initials: 'JB', attendance: 89 }
  ],
  summaryStats: { total: 32, present: 28, absent: 3, late: 1 }
};

export default function DailyMarkingTab() {
  const context = useOutletContext();
  const dailyData = context?.mockAttendanceData?.daily || mockDailyData;
  const studentsdata = dailyData.studentsdata || [];
  const summaryStats = dailyData.summaryStats || {};
  const [selectedClass, setSelectedClass] = useState(
    "Grade 10-A (32 students)"
  );
  const [selectedDate, setSelectedDate] = useState("2025-10-26");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="daily-marking">
      <div className="attendance-section">
        <div className="attendance-section__header">
          <div className="attendance-section__title-wrapper">
            <Calendar className="attendance-section__icon" />
            <div>
              <h2 className="attendance-section__title">Daily Attendance</h2>
              <p className="attendance-section__subtitle">
                Mark attendance for students by class
              </p>
            </div>
          </div>
        </div>

        <div className="attendance-filters">
          <div className="filter-group">
            <label className="filter-group__label">Class</label>
            <select
              className="filter-group__select"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option>Grade 10-A (32 students)</option>
              <option>Grade 9-B (28 students)</option>
              <option>Grade 8-C (30 students)</option>
            </select>
          </div>

          <CalenderInput
            label="Date"
            mode="single"
            value={selectedDate}
            onChange={(value) => setSelectedDate(value)}
          />

          <div className="filter-group filter-group--search">
            <label className="filter-group__label">Search Students</label>
            <div className="search-input">
              <input
                type="text"
                className="search-input__field"
                placeholder="Search by name or roll number"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="attendance-summary">
          <div className="summary-stat">
            <div className="summary-stat__value">{summaryStats?.total || '0'}</div>
            <div className="summary-stat__label">Total Students</div>
          </div>
          <div className="summary-stat summary-stat--present">
            <div className="summary-stat__value">{summaryStats?.present || '0'}</div>
            <div className="summary-stat__label">Present</div>
          </div>
          <div className="summary-stat summary-stat--absent">
            <div className="summary-stat__value">{summaryStats?.absent || '0'}</div>
            <div className="summary-stat__label">Absent</div>
          </div>
          <div className="summary-stat summary-stat--late">
            <div className="summary-stat__value">{summaryStats?.late || '0'}</div>
            <div className="summary-stat__label">Late</div>
          </div>
        </div>

        <div className="student-list">
          {studentsdata.map((student) => (
            <div key={student.id} className="student-card">
              <div className="student-card__info">
                <div className="student-card__avatar">{student.initials}</div>
                <div className="student-card__details">
                  <div className="student-card__name">{student.name}</div>
                  <div className="student-card__roll">Roll: {student.roll}</div>
                </div>
              </div>

              <div className="student-card__attendance">
                <div className="attendance-badge">
                  <span className="attendance-badge__text">
                    {student.attendance}% Attendance
                  </span>
                  <div className="attendance-badge__bar">
                    <div
                      className="attendance-badge__fill"
                      style={{ width: `${student.attendance}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="student-card__actions">
                <button className="action-btn action-btn--present">
                  <Check size={18} />
                </button>
                <button className="action-btn action-btn--absent">
                  <X size={18} />
                </button>
                <button className="action-btn action-btn--late">
                  <Clock size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
