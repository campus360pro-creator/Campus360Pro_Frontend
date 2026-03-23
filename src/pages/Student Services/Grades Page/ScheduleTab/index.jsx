import React from 'react'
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
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockScheduleData = {
  examSchedule: [
    {
      subject: "Mathematics",
      date: "2024-01-15",
      time: "09:00",
      duration: "3h",
      room: "Room 101",
      teacher: "Dr. Smith",
      status: "scheduled",
    },
    {
      subject: "Physics",
      date: "2024-01-16",
      time: "10:00",
      duration: "2h",
      room: "Room 102",
      teacher: "Prof. Johnson",
      status: "scheduled",
    },
    {
      subject: "Chemistry",
      date: "2024-01-17",
      time: "14:00",
      duration: "2.5h",
      room: "Lab 201",
      teacher: "Dr. Brown",
      status: "ongoing",
    },
    {
      subject: "Biology",
      date: "2024-01-10",
      time: "09:00",
      duration: "2h",
      room: "Lab 301",
      teacher: "Prof. Davis",
      status: "completed",
    }
  ]
};

export default function ScheduleTab() {
  const context = useOutletContext();
  const scheduleData = context?.mockGradesData?.schedule || mockScheduleData;
  const examSchedule = scheduleData.examSchedule || [];
  return (
    <div className="schedule">
      <div className="schedule__header">
        <div>
          <h2 className="schedule__title">Exam Schedule</h2>
          <p className="schedule__subtitle">Manage examination timetable</p>
        </div>
        <button className="btn btn--primary">
          <Plus size={18} />
          Schedule Exam
        </button>
      </div>

      <div className="schedule-table">
        <div className="schedule-table__header">
          <div className="schedule-table__cell schedule-table__cell--subject">Subject</div>
          <div className="schedule-table__cell schedule-table__cell--datetime">Date & Time</div>
          <div className="schedule-table__cell schedule-table__cell--duration">Duration</div>
          <div className="schedule-table__cell schedule-table__cell--room">Room</div>
          <div className="schedule-table__cell schedule-table__cell--teacher">Teacher</div>
          <div className="schedule-table__cell schedule-table__cell--status">Status</div>
          <div className="schedule-table__cell schedule-table__cell--actions">Actions</div>
        </div>

        <div className="schedule-table__body">
          {examSchedule.map((exam, idx) => (
            <div key={idx} className="schedule-table__row">
              <div className="schedule-table__cell schedule-table__cell--subject">
                <span className="subject-name">{exam.subject}</span>
              </div>
              <div className="schedule-table__cell schedule-table__cell--datetime">
                <div className="datetime-info">
                  <span className="datetime-info__date">{exam.date}</span>
                  <span className="datetime-info__time">{exam.time}</span>
                </div>
              </div>
              <div className="schedule-table__cell schedule-table__cell--duration">{exam.duration}</div>
              <div className="schedule-table__cell schedule-table__cell--room">{exam.room}</div>
              <div className="schedule-table__cell schedule-table__cell--teacher">{exam.teacher}</div>
              <div className="schedule-table__cell schedule-table__cell--status">
                <span className={`status-badge status-badge--${exam.status}`}>
                  {exam.status}
                </span>
              </div>
              <div className="schedule-table__cell schedule-table__cell--actions">
                <div className="action-buttons">
                  <button className="icon-btn">
                    <Edit2 size={16} />
                  </button>
                  <button className="icon-btn">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
