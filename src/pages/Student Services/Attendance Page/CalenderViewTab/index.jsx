import React from 'react'
import { Users, Bell, Download, Settings, Calendar, FileText, AlertTriangle, TrendingUp, BarChart3, Check, X, Clock } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockCalendarData = {
  calendarDays: Array.from({ length: 29 }, (_, i) => ({
    day: i + 1,
    attendance: i === 11 || i === 18 || i === 25 ? 95 : i === 6 || i === 16 ? 85 : Math.random() > 0.3 ? 60 : 50
  }))
};

export default function CalenderViewTab() {
  const context = useOutletContext();
  const calendarData = context?.mockAttendanceData?.calendar || mockCalendarData;
  const calendarDays = calendarData.calendarDays || [];
  return (
    <div className="calendar-view">
      <div className="calendar-card">
        <div className="calendar-card__header">
          <div className="calendar-card__title-wrapper">
            <Calendar className="calendar-card__icon" />
            <div>
              <h3 className="calendar-card__title">Attendance Calendar</h3>
              <p className="calendar-card__subtitle">Visual overview of attendance patterns</p>
            </div>
          </div>
        </div>

        <div className="calendar-grid">
          <div className="calendar-grid__header">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="calendar-grid__day-label">{day}</div>
            ))}
          </div>
          <div className="calendar-grid__body">
            {calendarDays.map((item) => (
              <div 
                key={item.day} 
                className={`calendar-cell ${
                  item.attendance >= 90 ? 'calendar-cell--high' : 
                  item.attendance >= 80 ? 'calendar-cell--medium' : 
                  'calendar-cell--low'
                }`}
              >
                <span className="calendar-cell__day">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="calendar-legend">
          <div className="legend-item">
            <div className="legend-item__color legend-item__color--high" />
            <span className="legend-item__label">95%+ Attendance</span>
          </div>
          <div className="legend-item">
            <div className="legend-item__color legend-item__color--medium" />
            <span className="legend-item__label">85-94% Attendance</span>
          </div>
          <div className="legend-item">
            <div className="legend-item__color legend-item__color--low" />
            <span className="legend-item__label">Below 85%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
