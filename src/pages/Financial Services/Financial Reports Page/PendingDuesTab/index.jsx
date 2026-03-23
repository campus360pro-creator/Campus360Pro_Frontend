import React from 'react'
import { TrendingUp, TrendingDown, AlertCircle, Clock } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockPendingData = {
  totalPending: { value: '$125,000', subtitle: '43 students', change: '-5.1% from last month', direction: 'down' },
  overdue: { value: '$45,000', subtitle: '12 students' },
  collectionRate: { value: '92.3%', subtitle: 'This month', change: '+2.1% improvement', direction: 'up' },
  byClass: [
    { label: 'Grade 1-3', value: '$35,000' },
    { label: 'Grade 4-6', value: '$45,000' },
    { label: 'Grade 7-9', value: '$45,000' }
  ],
  byPeriod: [
    { label: '1-30 days', value: '$80,000' },
    { label: '31-60 days', value: '$30,000' },
    { label: '60+ days', value: '$15,000', alert: true }
  ]
};

export default function PendingDuesTab() {
  const context = useOutletContext();
  const data = context?.mockReports?.pending || mockPendingData;
  const { totalPending, overdue, collectionRate, byClass, byPeriod } = data || {};

  return (
    <div className="pending">
      <div className="pending__cards">
        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Total Pending</span>
            <Clock className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{totalPending?.value}</div>
          <div className="metric-card__subtitle">{totalPending?.subtitle}</div>
          <div className={`metric-card__change ${totalPending?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {totalPending?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {totalPending?.change}
          </div>
        </div>

        <div className="metric-card metric-card--alert">
          <div className="metric-card__header">
            <span className="metric-card__label">Overdue Amount</span>
            <AlertCircle className="metric-card__icon" />
          </div>
          <div className="metric-card__value metric-card__value--alert">{overdue?.value}</div>
          <div className="metric-card__subtitle">{overdue?.subtitle}</div>
          <div className="metric-card__alert-badge">Action required</div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Collection Rate</span>
            <TrendingUp className="metric-card__icon" />
          </div>
          <div className="metric-card__value metric-card__value--success">{collectionRate?.value}</div>
          <div className="metric-card__subtitle">{collectionRate?.subtitle}</div>
          <div className={`metric-card__change ${collectionRate?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {collectionRate?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {collectionRate?.change}
          </div>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-card__header">
          <h3 className="detail-card__title">Pending Dues Analysis</h3>
          <p className="detail-card__subtitle">Breakdown by class and overdue period</p>
        </div>
        <div className="detail-card__grid">
          <div className="detail-card__section">
            <h4 className="detail-card__section-title">By Class</h4>
            <div className="detail-list">
              {(byClass || []).map((row, idx) => (
                <div className="detail-list__item" key={idx}>
                  <span className="detail-list__label">{row.label}</span>
                  <span className="detail-list__value">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="detail-card__section">
            <h4 className="detail-card__section-title">By Overdue Period</h4>
            <div className="detail-list">
              {(byPeriod || []).map((row, idx) => (
                <div className="detail-list__item" key={idx}>
                  <span className="detail-list__label">{row.label}</span>
                  <span className={`detail-list__value ${row.alert ? 'detail-list__value--alert' : ''}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
