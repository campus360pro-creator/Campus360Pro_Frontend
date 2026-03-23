import React from 'react'
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockCollectionsData = {
  breakdown: [
    { label: 'Tuition Fees', percent: 65, value: '$487,500' },
    { label: 'Transport Fees', percent: 20, value: '$150,000' },
    { label: 'Library & Lab Fees', percent: 15, value: '$112,500' }
  ]
};

export default function CollectionsTab() {
  const context = useOutletContext();
  const data = context?.mockReports?.collections || mockCollectionsData;
  const { breakdown } = data || {};

  return (
    <div className="collections">
      <div className="detail-card">
        <div className="detail-card__header">
          <h3 className="detail-card__title">Collection Details</h3>
          <p className="detail-card__subtitle">Detailed breakdown of collections by category</p>
        </div>
        <div className="detail-card__content">
          {(breakdown || []).map((row, idx) => (
            <div key={idx} className="detail-row">
              <span className="detail-row__label">{row.label}</span>
              <div className="detail-row__bar">
                <div className="detail-row__fill" style={{ width: `${row.percent}%` }} />
              </div>
              <span className="detail-row__value">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
