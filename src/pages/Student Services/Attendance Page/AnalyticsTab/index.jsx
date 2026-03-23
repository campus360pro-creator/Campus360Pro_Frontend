import React from 'react'
import { Users, Bell, Download, Settings, Calendar, FileText, AlertTriangle, TrendingUp, BarChart3, Check, X, Clock } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockAnalyticsData = {
  attendanceTrends: [
    { date: '1/15/2024', percentage: 92 },
    { date: '1/16/2024', percentage: 94 },
    { date: '1/17/2024', percentage: 91 },
    { date: '1/18/2024', percentage: 93 },
    { date: '1/19/2024', percentage: 94 }
  ],
  performanceCorrelation: [
    { type: 'high', header: 'High Attendance (95%+)', value: '87.2%', label: 'Average Grade Performance' },
    { type: 'medium', header: 'Medium Attendance (80-95%)', value: '74.8%', label: 'Average Grade Performance' },
    { type: 'low', header: 'Low Attendance (<80%)', value: '62.1%', label: 'Average Grade Performance' }
  ]
};

export default function AnalyticsTab() {
  const context = useOutletContext();
  const analyticsData = context?.mockAttendanceData?.analytics || mockAnalyticsData;
  const attendanceTrends = analyticsData.attendanceTrends || [];
  const performanceCorrelation = analyticsData.performanceCorrelation || [];
  return (
    <div className="analytics">
      <div className="analytics__grid">
        <div className="analytics-card">
          <div className="analytics-card__header">
            <div className="analytics-card__title-wrapper">
              <TrendingUp className="analytics-card__icon" />
              <div>
                <h3 className="analytics-card__title">Attendance Trends</h3>
                <p className="analytics-card__subtitle">Weekly attendance patterns</p>
              </div>
            </div>
          </div>

          <div className="trends-list">
            {(attendanceTrends || []).map((trend, idx) => (
              <div key={idx} className="trend-item">
                <span className="trend-item__date">{trend.date}</span>
                <div className="trend-item__bar">
                  <div 
                    className="trend-item__fill" 
                    style={{ width: `${trend.percentage}%` }}
                  />
                </div>
                <span className="trend-item__percentage">{trend.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-card">
          <div className="analytics-card__header">
            <div className="analytics-card__title-wrapper">
              <BarChart3 className="analytics-card__icon" />
              <div>
                <h3 className="analytics-card__title">Performance Correlation</h3>
                <p className="analytics-card__subtitle">Attendance impact on academic performance</p>
              </div>
            </div>
          </div>

          <div className="correlation-list">
            {(performanceCorrelation || []).map((correlation, idx) => (
              <div key={idx} className={`correlation-item correlation-item--${correlation.type}`}>
                <div className="correlation-item__header">{correlation.header}</div>
                <div className="correlation-item__value">{correlation.value}</div>
                <div className="correlation-item__label">{correlation.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
