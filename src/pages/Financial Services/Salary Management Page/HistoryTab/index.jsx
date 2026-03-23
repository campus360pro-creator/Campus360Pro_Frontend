// chnaged processing tab to history tab

import React, { useMemo } from 'react';
import './style.scss';
import CustomTable from '../../../../components/Table';

// Mock data - in a real app, this would come from an API or state management
const mockEmployees = [
  {
    id: "EMP001",
    name: "John Smith",
    netSalary: 81375,
    processed: true,
    approved: false,
    initials: "JS"
  },
  {
    id: "EMP002",
    name: "Sarah Johnson",
    netSalary: 99425,
    processed: false,
    approved: true,
    initials: "SJ"
  },
  {
    id: "EMP003",
    name: "Mike Davis",
    netSalary: 71925,
    processed: false,
    approved: false,
    initials: "MD"
  },
];

const HistoryTable = ({ processingData: propData }) => {
  const processingData = propData || mockEmployees;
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
      key: 'netSalary',
      header: 'Net Salary',
      align: 'right',
      format: 'currency',
      cellClassName: 'custom-table__value-strong'
    },
    {
      key: 'status',
      header: 'Status',
      align: 'left',
      render: (row) => {
        if (row.processed) {
          return (
            <span className="custom-table__status-badge custom-table__status-badge--processed">
              ✓ Processed
            </span>
          );
        } else if (row.approved) {
          return (
            <span className="custom-table__status-badge custom-table__status-badge--approved">
              ⓘ Approved
            </span>
          );
        } else {
          return (
            <button className="custom-table__action-btn custom-table__action-btn--primary">
              📋 Process
            </button>
          );
        }
      }
    }
  ], []);

  return (
    <div className="salary-processing__table-container">
      <div className="salary-processing__table-wrapper">
        <CustomTable
          columns={columns}
          data={processingData}
          className="salary-processing__table"
          emptyMessage="No employees found."
        />
      </div>
    </div>
  );
};

const SummaryCard = () => {
  return (
    <div className="summary-card">
      <div className="summary-card__icon">📅</div>
      <h3 className="summary-card__title">October 2025</h3>
      <p className="summary-card__subtitle">Selected Period</p>
      <div className="summary-card__stats">
        <div className="summary-card__stat">
          <p className="summary-card__stat-label">Total Employees</p>
          <p className="summary-card__stat-value">3</p>
        </div>
        <div className="summary-card__stat">
          <p className="summary-card__stat-label">Processed</p>
          <p className="summary-card__stat-value summary-card__stat-value--success">1</p>
        </div>
        <div className="summary-card__stat">
          <p className="summary-card__stat-label">Pending</p>
          <p className="summary-card__stat-value summary-card__stat-value--warning">1</p>
        </div>
        <div className="summary-card__stat summary-card__stat--total">
          <p className="summary-card__stat-label">Total Amount</p>
          <p className="summary-card__stat-value summary-card__stat-value--large">₹252,725</p>
        </div>
      </div>
      <button className="summary-card__btn">📄 Generate Report</button>
    </div>
  );
};

const SalaryProcessingHistory = () => {
  const processingData = mockEmployees;
  const totalAmount = processingData.reduce((sum, emp) => sum + emp.netSalary, 0);

  return (
    <div className="salary-processing">
      <div className="salary-processing__header">
        <div className="salary-processing__header-content">
          <h2 className="salary-processing__title">Salary Processing History</h2>
          <p className="salary-processing__subtitle">Process salaries for the selected month</p>
        </div>
        <div className="salary-processing__controls">
          <select className="salary-processing__select">
            <option>October</option>
          </select>
          <select className="salary-processing__select">
            <option>2025</option>
          </select>
        </div>
      </div>

      <div className="salary-processing__container">
        <div className="salary-processing__list">
          <HistoryTable processingData={processingData} />
          <div className="salary-processing__footer">
            <p className="salary-processing__summary">
              {processingData.length} employees • Total: ₹{totalAmount.toLocaleString()}
            </p>
            <button className="salary-processing__process-all">Process All</button>
          </div>
        </div>

        <div className="salary-processing__summary-card">
          <SummaryCard />
        </div>
      </div>
    </div>
  );
};

export default SalaryProcessingHistory;