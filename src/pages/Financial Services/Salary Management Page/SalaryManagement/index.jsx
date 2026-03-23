import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import TabBar from "../../../../components/TabBar";
import SalaryStatsCards from "../../../../components/FinancilServicesComponents/SalaryManagementComponents/SalaryStatsCards";
import AddEmployeeModal from "../../../../components/FinancilServicesComponents/SalaryManagementComponents/Modals/AddEmployee";
import "./style.scss";

// Mock data for stats calculation
const mockEmployees = [
  {
    id: "EMP001",
    name: "John Smith",
    designation: "Software Engineer",
    basicSalary: 75000,
    allowances: 29000,
    deductions: 22625,
    netSalary: 81375,
    status: "active",
  },
  {
    id: "EMP002",
    name: "Sarah Johnson",
    designation: "Product Manager",
    basicSalary: 95000,
    allowances: 36000,
    deductions: 31575,
    netSalary: 99425,
    status: "active",
  },
  {
    id: "EMP003",
    name: "Mike Davis",
    designation: "Designer",
    basicSalary: 65000,
    allowances: 25000,
    deductions: 18075,
    netSalary: 71925,
    status: "active",
  },
];

const mockAdvanceRequests = [
  {
    employee: mockEmployees[0],
    amount: 15000,
    requestDate: "2024-11-15",
    approvedDate: "2024-11-16",
    reason: "Medical emergency",
    status: "approved",
  },
  {
    employee: mockEmployees[2],
    amount: 8000,
    requestDate: "2024-11-20",
    approvedDate: null,
    reason: "Personal expenses",
    status: "pending",
  },
];

const SalaryManagement = () => {
  const [showAddEmployee, setShowAddEmployee] = useState(false);

  const stats = {
    totalEmployees: mockEmployees.length,
    monthlyPayroll: 2.4, // This could be calculated from employees data
    pendingAdvances: mockAdvanceRequests.filter((req) => req.status === "pending").length,
  };

  // Custom tabs for salary management
  const tabs = [
    { id: "employees", label: "Employees" },
    { id: "advances", label: "Advances" },
    { id: "reports", label: "Reports" },
    { id: "history", label: "History" },
  ];

  return (
    <div className="salary-management">
      <div className="salary-management__header">
        <h1 className="salary-management__title">Salary Management</h1>
        <div className="salary-management__actions">
          <button
            className="salary-management__btn"
            onClick={() => setShowAddEmployee(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5V19M5 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Add Employee
          </button>
          <button className="salary-management__btn salary-management__btn--secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 15V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V15M17 8L12 3M12 3L7 8M12 3V15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Export
          </button>
        </div>
      </div>

      <SalaryStatsCards stats={stats} />

      <div className="salary-management__tabs">
        <TabBar tabs={tabs} />
      </div>

      {/* Tab Content — now routed */}
      <div className="tab-content">
        <Outlet />
      </div>

      <AddEmployeeModal
        isOpen={showAddEmployee}
        onClose={() => setShowAddEmployee(false)}
        employees={mockEmployees}
      />
    </div>
  );
};

export default SalaryManagement;
// import React from 'react'

// export default function SalaryManagement() {
//   return (
//     <div>
//       SalaryManagement
//     </div>
//   )
// }
