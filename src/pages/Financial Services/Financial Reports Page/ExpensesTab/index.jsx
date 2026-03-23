import React from 'react'
import { TrendingDown, DollarSign, FileText, PieChart } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockExpensesData = {
  salary: { value: '$180,000', subtitle: 'Monthly salaries', badge: '72% of budget' },
  advances: { value: '$25,000', subtitle: 'Staff advances', badge: '8 pending' },
  others: { value: '$45,000', subtitle: 'Utilities & maintenance', change: '-6.2% from last month' },
  breakdown: [
    { label: 'Staff Salaries', percent: 72, value: '$180,000' },
    { label: 'Utilities & Maintenance', percent: 18, value: '$45,000' },
    { label: 'Advance Payments', percent: 10, value: '$25,000' }
  ]
};

export default function ExpensesTab() {
  const context = useOutletContext();
  const data = context?.mockReports?.expenses || mockExpensesData;
  const { salary, advances, others, breakdown } = data || {};

  return (
    <div className="expenses">
      <div className="expenses__cards">
        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Salary Expenses</span>
            <DollarSign className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{salary?.value}</div>
          <div className="metric-card__subtitle">{salary?.subtitle}</div>
          {salary?.badge && <div className="metric-card__badge">{salary.badge}</div>}
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Advance Payments</span>
            <FileText className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{advances?.value}</div>
          <div className="metric-card__subtitle">{advances?.subtitle}</div>
          {advances?.badge && <div className="metric-card__badge">{advances.badge}</div>}
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Other Expenses</span>
            <PieChart className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{others?.value}</div>
          <div className="metric-card__subtitle">{others?.subtitle}</div>
          {others?.change && (
            <div className="metric-card__change metric-card__change--positive">
              <TrendingDown size={14} /> {others.change}
            </div>
          )}
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-card__header">
          <h3 className="detail-card__title">Expense Breakdown</h3>
          <p className="detail-card__subtitle">Monthly expense distribution</p>
        </div>
        <div className="detail-card__content">
          {(breakdown || []).map((row, idx) => (
            <div key={idx} className="expense-row">
              <span className="expense-row__label">{row.label}</span>
              <div className="expense-row__bar">
                <div className="expense-row__fill" style={{ width: `${row.percent}%` }} />
              </div>
              <span className="expense-row__value">{row.value} ({row.percent}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
