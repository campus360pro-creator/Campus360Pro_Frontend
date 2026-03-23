import React, { useState } from 'react';
import './style.scss';

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const StatCard = ({ label, value, icon, iconClass, hasDropdown = false, dropdownOptions = [], selectedOption, onOptionChange }) => {
  return (
    <div className="stat-card">
      <div className="stat-card__head">
        <div className="stat-card__title">
          <div className={`stat-card__icon ${iconClass}`}>
            {icon}
          </div>
          <span>{label}</span>
        </div>
        {hasDropdown && dropdownOptions?.length > 0 ? (
          <select
            className="stat-card__period"
            value={selectedOption}
            onChange={(e) => onOptionChange?.(e.target.value)}
            aria-label={`${label} period selector`}
          >
            {dropdownOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : null}
      </div>
      <div className="stat-card__value">{value}</div>
    </div>
  );
};

const SalaryStatsCards = ({ stats = {} }) => {
  const [payrollMonth, setPayrollMonth] = useState("January");
  const [processedMonth, setProcessedMonth] = useState("January");

  const statCards = [
    {
      label: 'Total Employees',
      value: stats.totalEmployees || 0,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      iconClass: 'stat-card__icon--users'
    },
    {
      label: 'Monthly Payroll',
      value: `₹${stats.monthlyPayroll || 0}L`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      iconClass: 'stat-card__icon--money',
      hasDropdown: true,
      dropdownOptions: MONTHS,
      selectedOption: payrollMonth,
      onOptionChange: setPayrollMonth
    },
    {
      label: 'Pending Advances',
      value: stats.pendingAdvances || 0,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
          <line x1="1" y1="10" x2="23" y2="10"></line>
        </svg>
      ),
      iconClass: 'stat-card__icon--card'
    },
    {
      label: 'Processed This Month',
      value: stats.processedThisMonth || 0,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      ),
      iconClass: 'stat-card__icon--check',
      hasDropdown: true,
      dropdownOptions: MONTHS,
      selectedOption: processedMonth,
      onOptionChange: setProcessedMonth
    }
  ];

  return (
    <div className="stats-cards">
      {statCards.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default SalaryStatsCards;