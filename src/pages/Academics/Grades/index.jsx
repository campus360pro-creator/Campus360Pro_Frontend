import { useState } from "react";
import { Download } from "lucide-react";
import Tabs from "../../../components/tabs";
import Button from "../../../components/Form/Button";
import usePageTitle from "../../../hooks/usePageTitle";
import DashboardTab from "./components/DashboardTab";
import ScheduleTab from "./components/ScheduleTab";
import GradesTab from "./components/GradesTab";
import ReportsTab from "./components/ReportsTab";
import AnalyticsTab from "./components/AnalyticsTab";
import "./gradesPage.scss";

const mockGradesData = {
  dashboard: {
    stats: {
      totalStudents: { value: "1,247", subtitle: "+12% from last semester" },
      scheduledExams: { value: "24", subtitle: "Next 7 days" },
      averageGPA: { value: "3.64", subtitle: "+0.12 from last term" },
      pendingGrades: { value: "8", subtitle: "Require attention" },
    },
    topPerformers: [
      { rank: 1, name: "Alice Johnson", id: "STU001", gpa: 3.92 },
      { rank: 2, name: "Bob Smith", id: "STU002", gpa: 3.77 },
      { rank: 3, name: "Carol Davis", id: "STU003", gpa: 3.49 },
    ],
    recentResults: [{ subject: "Biology", details: "2024-01-10 • Lab 301", status: "completed", statusLabel: "Graded" }],
  },
  schedule: {
    examSchedule: [
      { subject: "Mathematics", date: "2024-01-15", time: "09:00", duration: "3h", room: "Room 101", teacher: "Dr. Smith", status: "scheduled" },
      { subject: "Physics", date: "2024-01-16", time: "10:00", duration: "2h", room: "Room 102", teacher: "Prof. Johnson", status: "scheduled" },
      { subject: "Chemistry", date: "2024-01-17", time: "14:00", duration: "2.5h", room: "Lab 201", teacher: "Dr. Brown", status: "ongoing" },
    ],
  },
  grades: {
    studentGrades: [
      { name: "Alice Johnson", id: "STU001", math: "95%", physics: "88%", chemistry: "92%", gpa: 3.92, rank: "#1" },
      { name: "Bob Smith", id: "STU002", math: "87%", physics: "91%", chemistry: "85%", gpa: 3.77, rank: "#2" },
      { name: "Carol Davis", id: "STU003", math: "78%", physics: "82%", chemistry: "88%", gpa: 3.49, rank: "#3" },
    ],
    gradeDistribution: [
      { grade: "A (90-100%)", percentage: 75 },
      { grade: "B (80-89%)", percentage: 50 },
      { grade: "C (70-79%)", percentage: 25 },
      { grade: "D (60-69%)", percentage: 8 },
    ],
  },
  analytics: {
    analyticsCards: [
      { label: "Pass Rate", value: "92.4%", change: "+2.4% from last term" },
      { label: "Top Subject", value: "Math", change: "Average: 87.2%" },
      { label: "Improvement", value: "+5.2%", change: "Average grade increase" },
      { label: "At Risk", value: "12", change: "Students need support" },
    ],
    performanceMetrics: [
      { name: "Mathematics", classAverage: "87.2%", highestScore: "98%", passRate: "94%" },
      { name: "Physics", classAverage: "82.1%", highestScore: "95%", passRate: "89%" },
      { name: "Chemistry", classAverage: "84.7%", highestScore: "96%", passRate: "91%" },
    ],
  },
};

export default function Grades() {
  usePageTitle("Grades");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedClass, setSelectedClass] = useState("Class 12-A");

  return (
    <div className="grades-page">
      <div className="grades-page__header">
        <div>
          <h1>Exam & Grade Management</h1>
          <p>Comprehensive academic assessment system</p>
        </div>
        <div className="grades-page__actions">
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
            <option>Class 12-A</option>
            <option>Class 11-B</option>
            <option>Class 10-C</option>
          </select>
          <Button colorType="primary" startIcon={<Download size={16} />}>
            Export Report
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onChange={(_, value) => setActiveTab(value)}
        variant="scrollable"
        items={[
          { value: "dashboard", label: "Dashboard" },
          { value: "schedule", label: "Schedule" },
          { value: "grades", label: "Grades" },
          { value: "reports", label: "Reports" },
          { value: "analytics", label: "Analytics" },
        ]}
      />

      <div className="grades-page__content">
        {activeTab === "dashboard" ? <DashboardTab data={mockGradesData.dashboard} /> : null}
        {activeTab === "schedule" ? <ScheduleTab data={mockGradesData.schedule} /> : null}
        {activeTab === "grades" ? <GradesTab data={mockGradesData.grades} /> : null}
        {activeTab === "reports" ? <ReportsTab /> : null}
        {activeTab === "analytics" ? <AnalyticsTab data={mockGradesData.analytics} /> : null}
      </div>
    </div>
  );
}