import React from "react";
import "./style.scss";

const ReportsTab = () => {
  const collectionEfficiencyData = [
    {
      label: "On-time Payments",
      value: 79,
    },
    {
      label: "Partial Payments",
      value: 42,
    },
    {
      label: "Overdue",
      value: 5,
    },
  ];

  const getColorByPercentage = (percentage) => {
    if (percentage >= 80) return "#22c55e"; // Green
    if (percentage >= 60) return "#eab308"; // Yellow
    if (percentage >= 40) return "#f97316"; // Orange
    return "#ef4444"; // Red
  };

  // const ReportsTab = ({ efficiencyData = [] }) => {
  // const dataToUse = efficiencyData.length > 0 ? efficiencyData : defaultEfficiencyData;

  return (
    <div className="overview">
      <div className="overview__grid">
        {/* Revenue Analytics */}
        <div className="card">
          <h3 className="card__title">Revenue Analytics</h3>
          <div className="revenue-item">
            <span className="revenue-item__label">This Month</span>
            <span className="revenue-item__value">$45,230</span>
          </div>
          <div className="revenue-item">
            <span className="revenue-item__label">Last Month</span>
            <span className="revenue-item__value">$38,450</span>
          </div>
          <div className="revenue-item">
            <span className="revenue-item__label">Growth</span>
            <span className="revenue-item__value revenue-item__value--success">
              +17.6%
            </span>
          </div>
        </div>

        {/* Collection Efficiency */}
         <div className="card">
      <h3 className="card__title">Collection Efficiency</h3>
      {collectionEfficiencyData.map((item, index) => {
        const fillColor = getColorByPercentage(item.value);
        
        return (
          <div key={index} className="efficiency-item">
            <div className="efficiency-item__header">
              <span className="efficiency-item__label">{item.label}</span>
              <span className="efficiency-item__value">{item.value}%</span>
            </div>
            <div className="efficiency-item__bar">
              <div 
                className="efficiency-item__fill" 
                style={{ 
                  width: `${item.value}%`, 
                  backgroundColor: fillColor 
                }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
        {/* <div className="card">
          <h3 className="card__title">Collection Efficiency</h3>
          <div className="efficiency-item">
            <div className="efficiency-item__header">
              <span className="efficiency-item__label">On-time Payments</span>
              <span className="efficiency-item__value">87%</span>
            </div>
            <div className="efficiency-item__bar">
              <div className="efficiency-item__fill" style={{ width: '87%', backgroundColor: '#ef4444' }}></div>
            </div>
          </div>
          <div className="efficiency-item">
            <div className="efficiency-item__header">
              <span className="efficiency-item__label">Partial Payments</span>
              <span className="efficiency-item__value">8%</span>
            </div>
            <div className="efficiency-item__bar">
              <div className="efficiency-item__fill" style={{ width: '8%', backgroundColor: '#ef4444' }}></div>
            </div>
          </div>
          <div className="efficiency-item">
            <div className="efficiency-item__header">
              <span className="efficiency-item__label">Overdue</span>
              <span className="efficiency-item__value">5%</span>
            </div>
            <div className="efficiency-item__bar">
              <div className="efficiency-item__fill" style={{ width: '5%', backgroundColor: '#ef4444' }}></div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ReportsTab;

//claude generated reportstab
// import React from 'react';
// import './style.scss';

// const ReportsTab = () => {
//   return (
//     <div className="reports">
//       <h2 className="reports__title">Financial Reports</h2>
//       <div className="reports__grid">
//         <div className="card card--report">
//           <div className="card__icon">
//             <svg width="32" height="32" viewBox="0 0 24 24" fill="#3b82f6">
//               <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
//             </svg>
//           </div>
//           <h3 className="card__subtitle">Monthly Revenue Report</h3>
//           <p className="card__description">Detailed breakdown of monthly collections</p>
//           <button className="btn btn--outline">Generate Report</button>
//         </div>

//         <div className="card card--report">
//           <div className="card__icon">
//             <svg width="32" height="32" viewBox="0 0 24 24" fill="#10b981">
//               <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
//             </svg>
//           </div>
//           <h3 className="card__subtitle">Student Payment Analysis</h3>
//           <p className="card__description">Track payment patterns by student</p>
//           <button className="btn btn--outline">Generate Report</button>
//         </div>

//         <div className="card card--report">
//           <div className="card__icon">
//             <svg width="32" height="32" viewBox="0 0 24 24" fill="#ef4444">
//               <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
//             </svg>
//           </div>
//           <h3 className="card__subtitle">Overdue Report</h3>
//           <p className="card__description">List of pending and overdue payments</p>
//           <button className="btn btn--outline">Generate Report</button>
//         </div>

//         <div className="card card--report">
//           <div className="card__icon">
//             <svg width="32" height="32" viewBox="0 0 24 24" fill="#f59e0b">
//               <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
//               <polyline points="14,2 14,8 20,8" fill="none" stroke="#fff" strokeWidth="2"/>
//             </svg>
//           </div>
//           <h3 className="card__subtitle">Custom Report</h3>
//           <p className="card__description">Create custom reports with filters</p>
//           <button className="btn btn--outline">Create Report</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReportsTab;
