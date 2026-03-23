import React from 'react';
import './style.scss';

const ReportCard = ({ title, subtitle, icon, iconClass, onGenerate }) => {
  return (
    <div className="report-card">
      <div className="report-card__header">
        <div className={`report-card__icon ${iconClass}`}>{icon}</div>
        <div className="report-card__header-content">
          <h3 className="report-card__title">{title}</h3>
          <p className="report-card__subtitle">{subtitle}</p>
        </div>
      </div>
      <button className="report-card__btn" onClick={onGenerate}>
        ↓ Generate Report
      </button>
    </div>
  );
};

const SalaryReports = () => {
  const handleGenerateReport = (reportType) => {
    console.log("Generating report:", reportType);
    // In a real app, this would trigger report generation
  };
  const reportCards = [
    {
      title: 'Monthly Payroll Report',
      subtitle: 'Detailed salary breakdown',
      icon: '📄',
      iconClass: 'report-card__icon--payroll'
    },
    {
      title: 'Tax Summary',
      subtitle: 'Tax deductions report',
      icon: '💰',
      iconClass: 'report-card__icon--tax'
    },
    {
      title: 'Advance Payments',
      subtitle: 'Advance salary report',
      icon: '💳',
      iconClass: 'report-card__icon--advances'
    }
  ];

  return (
    <div className="reports">
      <div className="reports__grid">
        {reportCards.map((report, index) => (
          <ReportCard
            key={index}
            {...report}
            onGenerate={() => handleGenerateReport(report.title)}
          />
        ))}
      </div>

      <div className="reports__analytics">
        <h3 className="reports__analytics-title">Payroll Analytics</h3>
        <p className="reports__analytics-subtitle">Monthly salary distribution and trends</p>
        <div className="reports__analytics-placeholder">
          <div className="reports__analytics-icon">📈</div>
          <p className="reports__analytics-text">Analytics chart would be displayed here</p>
        </div>
      </div>
    </div>
  );
};

export default SalaryReports;