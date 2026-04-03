import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PageLayout from "./layout/PageLayout";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Admissions from "./pages/Admissions";
import Teachers from "./pages/Employees/Teachers";
import Administration from "./pages/Employees/Administration";
import OperationalStaff from "./pages/Employees/OperationalStaff";
import FeeManagement from "./pages/FinancialServices/FeeManagement";
import SalaryManagement from "./pages/FinancialServices/SalaryManagement";
import OtherExpenses from "./pages/FinancialServices/OtherExpenses";
import FinancialReports from "./pages/FinancialServices/FinancialReports";
import StudentManagement from "./pages/Academics/StudentManagement";
import Attendance from "./pages/Academics/Attendance";
import Grades from "./pages/Academics/Grades";
import UserManagement from "./pages/UserManagement";
import Settings from "./pages/Settings";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<PageLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/home" element={<Home />} />
          <Route path="/admission" element={<Admissions />} />
          <Route path="/employees" element={<Navigate to="/teachers" replace />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/administration" element={<Administration />} />
          <Route path="/operational-staff" element={<OperationalStaff />} />
          <Route path="/fee-management" element={<FeeManagement />} />
          <Route path="/salary-management" element={<SalaryManagement />} />
          <Route path="/other-expenses" element={<OtherExpenses />} />
          <Route path="/financial-reports" element={<FinancialReports />} />
          <Route path="/student-management" element={<StudentManagement />} />
          <Route path="/student-attendence" element={<Attendance />} />
          <Route path="/student-grades" element={<Grades />} />
          <Route path="/user-management" element={<UserManagement />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
