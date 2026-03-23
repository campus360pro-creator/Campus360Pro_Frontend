import React, { useCallback, useMemo, useState } from 'react';
import './style.scss';
import CustomTable from '../../../../components/Table';
import Button from '../../../../components/Form(MUI)/Button';
import ViewEmployeeSalaryDetailsModal from '../../../../components/FinancilServicesComponents/SalaryManagementComponents/Modals/ViewEmployeeSalaryDetails';

// Mock data - in a real app, this would come from an API or state management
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
    initials: "JS"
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
    initials: "SJ"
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
    initials: "MD"
  },
];

const EmployeeList = () => {
  const employees = mockEmployees;
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = useCallback((employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  }, []);

  const columns = useMemo(() => [
    {
      key: 'employee',
      header: 'Employee',
      type: 'avatar',
      nameKey: 'name',
      idKey: 'id',
      initialsKey: 'initials',
      avatarKey: 'avatarUrl',
      align: 'left'
    },
    {
      key: 'designation',
      header: 'Designation',
      align: 'left'
    },
    {
      key: 'basicSalary',
      header: 'Basic Salary',
      align: 'right',
      format: 'currency',
      cellClassName: 'custom-table__value-strong'
    },
    {
      key: 'allowances',
      header: 'Allowances',
      align: 'right',
      render: (row) => (
        <span className="custom-table__value-positive">
          +₹{Number(row.allowances || 0).toLocaleString()}
        </span>
      )
    },
    {
      key: 'deductions',
      header: 'Deductions',
      align: 'right',
      render: (row) => (
        <span className="custom-table__value-negative">
          -₹{Number(row.deductions || 0).toLocaleString()}
        </span>
      )
    },
    {
      key: 'netSalary',
      header: 'Net Salary',
      align: 'right',
      format: 'currency',
      cellClassName: 'custom-table__value-strong'
    },
    {
      key: 'status',
      header: 'Status',
      type: 'status',
      align: 'left',
      statusMap: {
        active: 'Active'
      }
    },
    {
      key: 'actions',
      header: 'Actions',
      headerClassName: 'employee-list__actions-column',
      align: 'left',
      render: (row) => (
        <div className="custom-table__actions">
          <Button
            variant="filled"
            color="primary"
            size="small"
            onClick={() => handleViewDetails(row)}
          >
            View
          </Button>
          <Button
            variant="outlined"
            color="primary"
            size="small"
            aria-label={`Edit ${row.name}`}
          >
            Edit
          </Button>
        </div>
      )
    }
  ], [handleViewDetails]);
  

  return (
    <div className="employee-list">
      <div className="employee-list__header">
        <div className="employee-list__header-content">
          <h2 className="employee-list__title">Employee List</h2>
          <p className="employee-list__subtitle">Manage employee salary information</p>
        </div>
        <div className="employee-list__controls">
          <div className="employee-list__search">
            <span className="employee-list__search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search employees..." 
              className="employee-list__search-input" 
            />
          </div>
          <select className="employee-list__filter">
            <option>All Departments</option>
          </select>
        </div>
      </div>

      <div className="employee-list__table-container">
        <div className="employee-list__table-wrapper">
          <CustomTable
            columns={columns}
            data={employees}
            className="employee-list__table"
            emptyMessage="No employees found."
          />
        </div>
      </div>

      <ViewEmployeeSalaryDetailsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        employee={selectedEmployee}
      />
    </div>
  );
};

export default EmployeeList;