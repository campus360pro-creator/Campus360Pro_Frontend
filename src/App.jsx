import { Routes, Route } from "react-router-dom";

import PortalLayout from "./Layouts/PortalLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import Admission from "./pages/AdmissionsPage/Admissions";
import Teachers from "./pages/Employees/Teachers";
import Administration from "./pages/Employees/Administration";
import OperationalStaff from "./pages/Employees/OperationalStaff";
import Classes from "./pages/Classes";
import Academics from "./pages/Academics";

import AttendanceManagement from "./pages/Student Services/Attendance Page/Attendance";
import DailyMarkingTab from "./pages/Student Services/Attendance Page/DailyMarkingTab";
import ReportsTabAttendance from "./pages/Student Services/Attendance Page/ReportsTab";
import CalenderViewTab from "./pages/Student Services/Attendance Page/CalenderViewTab";
import AnalyticsTabAttendance from "./pages/Student Services/Attendance Page/AnalyticsTab";

import ExamGradeManagement from "./pages/Student Services/Grades Page/Grades";
import DashboardTab from "./pages/Student Services/Grades Page/DashboardTab";
import ScheduleTab from "./pages/Student Services/Grades Page/ScheduleTab";
import GradesTab from "./pages/Student Services/Grades Page/GradesTab";
import ReportsTabGrades from "./pages/Student Services/Grades Page/ReportsTab";
import AnalyticsTabGrades from "./pages/Student Services/Grades Page/AnalyticsTab";

import StudentManagement from "./pages/Student Services/StudentManagement";

import SalaryManagement from "./pages/Financial Services/Salary Management Page/SalaryManagement";
import EmployeeList from "./pages/Financial Services/Salary Management Page/EmployeesTab";
import SalaryProcessingHistory from "./pages/Financial Services/Salary Management Page/HistoryTab";
import Advances from "./pages/Financial Services/Salary Management Page/AdvancesTab";
import SalaryReports from "./pages/Financial Services/Salary Management Page/SalaryReportsTab";

import FinancialReports from "./pages/Financial Services/Financial Reports Page/FinancialReports";
import OverviewTabFinancial from "./pages/Financial Services/Financial Reports Page/OverviewTab";
import CollectionsTab from "./pages/Financial Services/Financial Reports Page/CollectionsTab";
import ExpensesTab from "./pages/Financial Services/Financial Reports Page/ExpensesTab";
import PendingDuesTab from "./pages/Financial Services/Financial Reports Page/PendingDuesTab";
import PLStatementTab from "./pages/Financial Services/Financial Reports Page/PLStatementTab";

import FeeManagement from "./pages/Financial Services/Fee Management Page/FeeManagement";
import OverviewTab from "./pages/Financial Services/Fee Management Page/OverviewTab";
import StudentsTab from "./pages/Financial Services/Fee Management Page/StudentsTab";
import PaymentsTab from "./pages/Financial Services/Fee Management Page/PaymentsTab";
import ReportsTab from "./pages/Financial Services/Fee Management Page/FeeReportsTab";

import Settings from "./pages/Settings";
import UserManagement from "./pages/User Management";
import OtherExpenses from "./pages/Financial Services/Other Expenses";
import Users from "./pages/User Management/Users";
import Login from "./pages/Login";
import { SampleProducts } from "./pages/SampleProducts";

function App() {
  return (
    <Routes>
      {/* Login page */}
      <Route path="/login" element={<Login />} />

      <Route path="/sample-products" element={<SampleProducts />} />
      
      {/* Portal layout wraps all sidebar pages */}
      <Route element={<PortalLayout />}>
        {/* Default route */}
        <Route path="/" element={<Dashboard />} />
        {/* Sidebar pages */}
        <Route path="/admission" element={<Admission />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/employee-adminstration" element={<Administration />} />
        <Route path="/operational-staff" element={<OperationalStaff />} />

        <Route path="/classes" element={<Classes />} />
        <Route path="/academics" element={<Academics />} />

        <Route path="student-attendence" element={<AttendanceManagement />}>
          <Route index element={<DailyMarkingTab />} />
          <Route path="daily" element={<DailyMarkingTab />} />
          <Route path="reports" element={<ReportsTabAttendance />} />
          <Route path="calendar" element={<CalenderViewTab />} />
          <Route path="analytics" element={<AnalyticsTabAttendance />} />
        </Route>
        <Route path="student-grades" element={<ExamGradeManagement />}>
          <Route index element={<DashboardTab />} />
          <Route path="dashboard" element={<DashboardTab />} />
          <Route path="schedule" element={<ScheduleTab />} />
          <Route path="grades" element={<GradesTab />} />
          <Route path="reports" element={<ReportsTabGrades />} />
          <Route path="analytics" element={<AnalyticsTabGrades />} />
        </Route>
        <Route path="/student-management" element={<StudentManagement />} />

        <Route path="/other-expenses" element={<OtherExpenses />} />

        {/* <Route path="/fee-management" element={<FeeManagement />} /> */}
        <Route path="fee-management" element={<FeeManagement />}>
          <Route index element={<OverviewTab />} />
          <Route path="overview" element={<OverviewTab />} />
          <Route path="students" element={<StudentsTab />} />
          <Route path="payments" element={<PaymentsTab />} />
          <Route path="reports" element={<ReportsTab />} />
        </Route>
        <Route path="financial-reports" element={<FinancialReports />}>
          <Route index element={<OverviewTabFinancial />} />
          <Route path="overview" element={<OverviewTabFinancial />} />
          <Route path="collections" element={<CollectionsTab />} />
          <Route path="expenses" element={<ExpensesTab />} />
          <Route path="pending" element={<PendingDuesTab />} />
          <Route path="pl" element={<PLStatementTab />} />
        </Route>
        <Route path="salary-management" element={<SalaryManagement />}>
          <Route index element={<EmployeeList />} />
          <Route path="employees" element={<EmployeeList />} />
          <Route path="advances" element={<Advances />} />
          <Route path="reports" element={<SalaryReports />} />
          <Route path="history" element={<SalaryProcessingHistory />} />
        </Route>

        <Route path="/user-management" element={<Users />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
export default App;
