import React from 'react'
import { Download, FileText } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockReportsData = {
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
};

export default function ReportsTab() {
  const context = useOutletContext();
  const reportsData = context?.mockAttendanceData?.reports || mockReportsData;
  const monthlyReport = reportsData.monthlyReport || {};
  return (
    <div className="reports">
      <div className="reports__grid">
        <div className="report-card">
          <div className="report-card__header">
            <div className="report-card__title-wrapper">
              <FileText className="report-card__icon" />
              <div>
                <h3 className="report-card__title">Monthly Report</h3>
                <p className="report-card__subtitle">Attendance summary for the current month</p>
              </div>
            </div>
          </div>

          <div className="report-card__stats">
            <div className="stat-box">
              <div className="stat-box__value">{monthlyReport?.averageAttendance || '0%'}</div>
              <div className="stat-box__label">Average Attendance</div>
            </div>
            <div className="stat-box">
              <div className="stat-box__value">{monthlyReport?.schoolDays || '0'}</div>
              <div className="stat-box__label">School Days</div>
            </div>
          </div>

          <div className="report-card__breakdown">
            {(monthlyReport?.breakdown || []).map((item, idx) => (
              <div key={idx} className="breakdown-item">
                <div className="breakdown-item__info">
                  <span className="breakdown-item__label">{item.label}</span>
                  <span className="breakdown-item__percentage">{item.percentage}%</span>
                </div>
                <div className="breakdown-item__bar">
                  <div className="breakdown-item__fill" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>

          <button className="report-card__download">
            <Download size={18} />
            Download Full Report
          </button>
        </div>
      </div>
    </div>
  )
}
