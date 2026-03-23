import React from 'react'
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockOverviewData = {
  revenueVsExpenses: [
    { month: 'Jan', revenue: 850000, expense: 280000 },
    { month: 'Feb', revenue: 720000, expense: 295000 },
    { month: 'Mar', revenue: 680000, expense: 310000 },
    { month: 'Apr', revenue: 790000, expense: 285000 },
    { month: 'May', revenue: 850000, expense: 320000 },
    { month: 'Jun', revenue: 750000, expense: 290000 }
  ],
  distribution: [
    { label: 'Tuition Fees', value: 65 },
    { label: 'Transport Fees', value: 20 },
    { label: 'Other Fees', value: 15 }
  ]
};

export default function OverviewTab() {
  const context = useOutletContext();
  const data = context?.mockReports?.overview || mockOverviewData;
  const revenueVsExpenses = data?.revenueVsExpenses || [];
  const distribution = data?.distribution || [];

  return (
    <div className="overview">
      <div className="overview__charts">
        <div className="chart-card">
          <div className="chart-card__header">
            <h3 className="chart-card__title">Revenue vs Expenses</h3>
            <p className="chart-card__subtitle">Monthly comparison for the last 6 months</p>
          </div>
          <div className="chart-card__content">
            {revenueVsExpenses.map((data, idx) => (
              <div key={idx} className="bar-chart-row">
                <span className="bar-chart-row__label">{data.month}</span>
                <div className="bar-chart-row__bars">
                  <div 
                    className="bar-chart-row__bar bar-chart-row__bar--revenue"
                    style={{ width: `${(data.revenue / 1000000) * 100}%` }}
                  />
                  <div 
                    className="bar-chart-row__bar bar-chart-row__bar--expense"
                    style={{ width: `${(data.expense / 1000000) * 100}%` }}
                  />
                </div>
                <div className="bar-chart-row__values">
                  <span className="bar-chart-row__value">${(data.revenue / 1000).toFixed(0)}k</span>
                  <span className="bar-chart-row__value bar-chart-row__value--expense">${(data.expense / 1000).toFixed(0)}k</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-card__header">
            <h3 className="chart-card__title">Collection Distribution</h3>
            <p className="chart-card__subtitle">Breakdown by fee categories</p>
          </div>
          <div className="chart-card__content">
            {distribution.map((data, idx) => (
              <div key={idx} className="progress-row">
                <div className="progress-row__header">
                  <span className="progress-row__label">{data.label}</span>
                  <span className="progress-row__value">{data.value}%</span>
                </div>
                <div className="progress-row__bar">
                  <div 
                    className="progress-row__fill"
                    style={{ width: `${data.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
