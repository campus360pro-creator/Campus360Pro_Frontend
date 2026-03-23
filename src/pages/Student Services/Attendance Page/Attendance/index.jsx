import React from 'react';
import { Outlet } from 'react-router-dom';
import { Users, Bell, Download, Settings, Calendar, FileText, AlertTriangle, TrendingUp, BarChart3, Check, X, Clock } from 'lucide-react';
import './style.scss';
import AttendanceStatsCards from '../../../../components/StudentManagementServices/Attendance/AttendanceStatsCards';
import TabBar from "../../../../components/TabBar"

// Mock data for stats calculation - in a real app, this would come from an API
const mockAttendanceData = {
    stats: {
      totalStudents: { value: '1,247', subtitle: 'Across all classes' },
      presentToday: { value: '1,189', change: '+2.3% from yesterday' },
      absentToday: { value: '42', change: '-1.2% from yesterday' },
      lateArrivals: { value: '16', change: 'Same as yesterday' }
    },
    daily: {
      studentsdata: [
        { id: 1, name: 'Alex Johnson', roll: '10A001', initials: 'AJ', attendance: 92 },
        { id: 2, name: 'Sarah Wilson', roll: '10A002', initials: 'SW', attendance: 96 },
        { id: 3, name: 'Mike Chen', roll: '10A003', initials: 'MC', attendance: 88 },
        { id: 4, name: 'Emma Davis', roll: '10A004', initials: 'ED', attendance: 94 },
        { id: 5, name: 'James Brown', roll: '10A005', initials: 'JB', attendance: 89 }
      ],
      summaryStats: { total: 32, present: 28, absent: 3, late: 1 }
    },
    reports: {
      monthlyReport: {
        averageAttendance: '94.2%',
        schoolDays: 22,
        breakdown: [
          { label: 'Grade 10-A', percentage: 96 },
          { label: 'Grade 9-B', percentage: 92 },
          { label: 'Grade 8-C', percentage: 89 }
        ]
      },
      alerts: [
        { name: 'Mike Chen', reason: 'Absent for 3 consecutive days', type: 'critical' },
        { name: 'Lisa Wang', reason: 'Below 80% attendance threshold', type: 'warning' },
        { name: 'John Smith', reason: 'Frequently late arrivals', type: 'info' }
      ]
    },
    calendar: {
      calendarDays: Array.from({ length: 29 }, (_, i) => ({
        day: i + 1,
        attendance: i === 11 || i === 18 || i === 25 ? 95 : i === 6 || i === 16 ? 85 : Math.random() > 0.3 ? 60 : 50
      }))
    },
    analytics: {
      attendanceTrends: [
        { date: '1/15/2024', percentage: 92 },
        { date: '1/16/2024', percentage: 94 },
        { date: '1/17/2024', percentage: 91 },
        { date: '1/18/2024', percentage: 93 },
        { date: '1/19/2024', percentage: 94 }
      ],
      performanceCorrelation: [
        { type: 'high', header: 'High Attendance (95%+)', value: '87.2%', label: 'Average Grade Performance' },
        { type: 'medium', header: 'Medium Attendance (80-95%)', value: '74.8%', label: 'Average Grade Performance' },
        { type: 'low', header: 'Low Attendance (<80%)', value: '62.1%', label: 'Average Grade Performance' }
      ]
    }
  };

const AttendanceManagement = () => {
  const tabs = [
    { id: 'daily', label: 'Daily Marking' },
    { id: 'reports', label: 'Reports' },
    { id: 'calendar', label: 'Calendar View' },
    { id: 'analytics', label: 'Analytics' }
  ];

  return (
    <div className="attendance-management">
      <div className="attendance-management__header">
        <div className="attendance-management__title-section">
          <h1 className="attendance-management__title">Attendance Management</h1>
          <p className="attendance-management__subtitle">Track and manage daily student attendance</p>
        </div>
        <div className="attendance-management__actions">
          <button className="btn btn--ghost">
            <Bell size={18} />
            Notifications
          </button>
          <button className="btn btn--ghost">
            <Download size={18} />
            Export
          </button>
          <button className="btn btn--primary">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </div>

      <AttendanceStatsCards stats={mockAttendanceData.stats} />

      <div className="attendance__tabs">
        <TabBar tabs={tabs}/>
      </div>

      {/* Tab Content — now routed */}
      <div className="tab-content">
        <Outlet context={{ mockAttendanceData }} />
      </div>

    </div>
  );
};

export default AttendanceManagement;
// import React from 'react'

// export default function Attendance() {
//   return (
//     <div>
//       Attendance
//     </div>
//   )
// }
