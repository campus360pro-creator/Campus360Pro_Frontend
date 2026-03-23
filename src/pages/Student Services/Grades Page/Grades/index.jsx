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
import { Outlet } from "react-router-dom";
import TabBar from "../../../../components/TabBar"
import "./style.scss";

// Mock data for stats calculation - in a real app, this would come from an API
const mockGradesData = {
    dashboard: {
      stats: {
        totalStudents: { value: '1,247', subtitle: '+12% from last semester' },
        scheduledExams: { value: '24', subtitle: 'Next 7 days' },
        averageGPA: { value: '3.64', subtitle: '+0.12 from last term' },
        pendingGrades: { value: '8', subtitle: 'Require attention' }
      },
      topPerformers: [
        { rank: 1, name: "Alice Johnson", id: "STU001", gpa: 3.92 },
        { rank: 2, name: "Bob Smith", id: "STU002", gpa: 3.77 },
        { rank: 3, name: "Carol Davis", id: "STU003", gpa: 3.49 }
      ],
      recentResults: [
        { subject: "Biology", details: "2024-01-10 • Lab 301", status: "completed", statusLabel: "Graded" }
      ]
    },
    schedule: {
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
    },
    grades: {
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
    },
    analytics: {
      analyticsCards: [
        {
          icon: <TrendingUp className="analytics-card__icon" />,
          label: "Pass Rate",
          value: "92.4%",
          change: "+2.4% from last term"
        },
        {
          icon: <GraduationCap className="analytics-card__icon" />,
          label: "Top Subject",
          value: "Math",
          change: "Average: 87.2%"
        },
        {
          icon: <TrendingUp className="analytics-card__icon" />,
          label: "Improvement",
          value: "+5.2%",
          change: "Average grade increase"
        },
        {
          icon: <AlertCircle className="analytics-card__icon" />,
          label: "At Risk",
          value: "12",
          change: "Students need support"
        }
      ],
      performanceMetrics: [
        {
          name: "Mathematics",
          classAverage: "87.2%",
          highestScore: "98%",
          passRate: "94%"
        },
        {
          name: "Physics",
          classAverage: "82.1%",
          highestScore: "95%",
          passRate: "89%"
        },
        {
          name: "Chemistry",
          classAverage: "84.7%",
          highestScore: "96%",
          passRate: "91%"
        }
      ]
    }
  };

const ExamGradeManagement = () => {
  const [selectedClass, setSelectedClass] = useState("Class 12-A");

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "grades", label: "Grades", icon: GraduationCap },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
  ];

  return (
    <div className="exam-grade-management">
      <div className="exam-grade-management__header">
        <div className="exam-grade-management__title-section">
          <h1 className="exam-grade-management__title">
            Exam & Grade Management
          </h1>
          <p className="exam-grade-management__subtitle">
            Comprehensive academic assessment system
          </p>
        </div>
        <div className="exam-grade-management__actions">
          <select
            className="select-input"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option>Class 12-A</option>
            <option>Class 11-B</option>
            <option>Class 10-C</option>
          </select>
          <button className="btn btn--primary">
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      <div className="grades__tabs">
        <TabBar tabs={tabs} />
      </div>

      {/* Tab Content — now routed */}
      <div className="tab-content">
        <Outlet context={{ mockGradesData }} />
      </div>
    </div>
  );
};

export default ExamGradeManagement;
