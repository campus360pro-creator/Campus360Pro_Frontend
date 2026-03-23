import React from "react";
import { Users, Clock } from 'lucide-react';
import "./style.scss"

export default function AttendanceStatsCards({ stats }) {
  const { totalStudents, presentToday, absentToday, lateArrivals } = stats || {};

  return (
    <div className="summary-cards">
      <div className="metric-card">
        <div className="metric-card__header">
          <Users className="metric-card__icon-large" />
          <span className="metric-card__label">Total Students</span>
        </div>
        <div className="metric-card__value">{totalStudents?.value || '0'}</div>
        <div className="metric-card__subtitle">{totalStudents?.subtitle || ''}</div>
      </div>

      <div className="metric-card">
        <div className="metric-card__header">
          <Users className="metric-card__icon-large" />
          <span className="metric-card__label">Present Today</span>
        </div>
        <div className="metric-card__value metric-card__value--success">
          {presentToday?.value || '0'}
        </div>
        <div className="metric-card__change metric-card__change--positive">
          {presentToday?.change || ''}
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-card__header">
          <Users className="metric-card__icon-large" />
          <span className="metric-card__label">Absent Today</span>
        </div>
        <div className="metric-card__value metric-card__value--danger">{absentToday?.value || '0'}</div>
        <div className="metric-card__change metric-card__change--negative">
          {absentToday?.change || ''}
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-card__header">
          <Clock className="metric-card__icon-large" />
          <span className="metric-card__label">Late Arrivals</span>
        </div>
        <div className="metric-card__value metric-card__value--warning">{lateArrivals?.value || '0'}</div>
        <div className="metric-card__change metric-card__change--neutral">
          {lateArrivals?.change || ''}
        </div>
      </div>
    </div>
  );
}
