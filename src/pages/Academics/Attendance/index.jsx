import { useState } from "react";
import { Bell, Download, Settings } from "lucide-react";
import Tabs from "../../../components/tabs";
import Button from "../../../components/Form/Button";
import usePageTitle from "../../../hooks/usePageTitle";
import AttendanceStatsCards from "./components/AttendanceStatsCards";
import DailyMarkingTab from "./components/DailyMarkingTab";
import ReportsTab from "./components/ReportsTab";
import CalendarViewTab from "./components/CalendarViewTab";
import AnalyticsTab from "./components/AnalyticsTab";
import "./attendancePage.scss";

const mockAttendanceData = {
  stats: {
    totalStudents: { value: "1,247", subtitle: "Across all classes" },
    presentToday: { value: "1,189", change: "+2.3% from yesterday" },
    absentToday: { value: "42", change: "-1.2% from yesterday" },
    lateArrivals: { value: "16", change: "Same as yesterday" },
  },
  daily: {
    studentsdata: [
      { id: 1, name: "Alex Johnson", roll: "10A001", initials: "AJ", attendance: 92 },
      { id: 2, name: "Sarah Wilson", roll: "10A002", initials: "SW", attendance: 96 },
      { id: 3, name: "Mike Chen", roll: "10A003", initials: "MC", attendance: 88 },
      { id: 4, name: "Emma Davis", roll: "10A004", initials: "ED", attendance: 94 },
      { id: 5, name: "James Brown", roll: "10A005", initials: "JB", attendance: 89 },
    ],
    summaryStats: { total: 32, present: 28, absent: 3, late: 1 },
  },
  reports: {
    monthlyReport: {
      averageAttendance: "94.2%",
      schoolDays: 22,
      breakdown: [
        { label: "Grade 10-A", percentage: 96 },
        { label: "Grade 9-B", percentage: 92 },
        { label: "Grade 8-C", percentage: 89 },
      ],
    },
  },
  calendar: {
    calendarDays: Array.from({ length: 29 }, (_, i) => ({
      day: i + 1,
      attendance: i % 9 === 0 ? 95 : i % 6 === 0 ? 85 : 75,
    })),
  },
  analytics: {
    attendanceTrends: [
      { date: "1/15/2024", percentage: 92 },
      { date: "1/16/2024", percentage: 94 },
      { date: "1/17/2024", percentage: 91 },
      { date: "1/18/2024", percentage: 93 },
      { date: "1/19/2024", percentage: 94 },
    ],
    performanceCorrelation: [
      { type: "high", header: "High Attendance (95%+)", value: "87.2%", label: "Average Grade Performance" },
      { type: "medium", header: "Medium Attendance (80-95%)", value: "74.8%", label: "Average Grade Performance" },
      { type: "low", header: "Low Attendance (<80%)", value: "62.1%", label: "Average Grade Performance" },
    ],
  },
};

export default function Attendance() {
  usePageTitle("Attendance");
  const [activeTab, setActiveTab] = useState("daily");

  return (
    <div className="attendance-management-page">
      <div className="attendance-management-page__header">
        <div>
          <h1>Attendance Management</h1>
          <p>Track and manage daily student attendance</p>
        </div>
        <div className="attendance-management-page__actions">
          <Button variant="outlined" colorType="primary" startIcon={<Bell size={16} />}>
            Notifications
          </Button>
          <Button variant="outlined" colorType="primary" startIcon={<Download size={16} />}>
            Export
          </Button>
          <Button colorType="primary" startIcon={<Settings size={16} />}>
            Settings
          </Button>
        </div>
      </div>

      <AttendanceStatsCards stats={mockAttendanceData.stats} />

      <Tabs
        value={activeTab}
        onChange={(_, value) => setActiveTab(value)}
        variant="scrollable"
        items={[
          { value: "daily", label: "Daily Marking" },
          { value: "reports", label: "Reports" },
          { value: "calendar", label: "Calendar View" },
          { value: "analytics", label: "Analytics" },
        ]}
      />

      <div className="attendance-management-page__content">
        {activeTab === "daily" ? <DailyMarkingTab data={mockAttendanceData.daily} /> : null}
        {activeTab === "reports" ? <ReportsTab data={mockAttendanceData.reports} /> : null}
        {activeTab === "calendar" ? <CalendarViewTab data={mockAttendanceData.calendar} /> : null}
        {activeTab === "analytics" ? <AnalyticsTab data={mockAttendanceData.analytics} /> : null}
      </div>
    </div>
  );
}