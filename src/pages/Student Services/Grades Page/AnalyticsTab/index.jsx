import React from 'react'
import {
  BarChart3,
  Calendar,
  GraduationCap,
  FileText,
  TrendingUp,
  Users,
  Eye,
  Edit2,
  Trash2,
  Download,
  Plus,
  Search,
  Filter,
  Bell,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockAnalyticsData = {
  analyticsCards: [
    {
      icon: <TrendingUp className="analytics-card__icon" />,
      label: "Pass Rate",
      value: "92.4%",
      change: "+2.4% from last term"
    },
    {
      icon: <GraduationCap className="analytics-card__icon" />,
      label: "Top Subject",
      value: "Math",
      change: "Average: 87.2%"
    },
    {
      icon: <TrendingUp className="analytics-card__icon" />,
      label: "Improvement",
      value: "+5.2%",
      change: "Average grade increase"
    },
    {
      icon: <AlertCircle className="analytics-card__icon" />,
      label: "At Risk",
      value: "12",
      change: "Students need support"
    }
  ],
  performanceMetrics: [
    {
      name: "Mathematics",
      classAverage: "87.2%",
      highestScore: "98%",
      passRate: "94%"
    },
    {
      name: "Physics",
      classAverage: "82.1%",
      highestScore: "95%",
      passRate: "89%"
    },
    {
      name: "Chemistry",
      classAverage: "84.7%",
      highestScore: "96%",
      passRate: "91%"
    }
  ]
};

export default function AnalyticsTab() {
  const context = useOutletContext();
  const analyticsData = context?.mockGradesData?.analytics || mockAnalyticsData;
  const analyticsCards = analyticsData.analyticsCards || [];
  const performanceMetrics = analyticsData.performanceMetrics || [];
  return (
    <div className="analytics">
      <div className="analytics__header">
        <h2 className="analytics__title">Academic Analytics</h2>
        <p className="analytics__subtitle">Comprehensive performance insights and trends</p>
      </div>

      <div className="analytics-cards">
        {(analyticsCards || []).map((card, idx) => (
          <div key={idx} className="analytics-card">
            <div className="analytics-card__header">
              {card.icon}
              <span className="analytics-card__label">{card.label}</span>
            </div>
            <div className="analytics-card__value">{card.value}</div>
            <div className="analytics-card__change">{card.change}</div>
          </div>
        ))}
      </div>

      <div className="analytics__charts">
        <div className="chart-card">
          <h3 className="chart-card__title">Subject Performance Trends</h3>
          <p className="chart-card__subtitle">Average grades over the past 6 months</p>
          <div className="chart-placeholder">
            <p>Performance trend chart would be displayed here</p>
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-card__title">Grade Distribution Analysis</h3>
          <p className="chart-card__subtitle">Current term grade distribution across all subjects</p>
          <div className="chart-placeholder">
            <p>Grade distribution chart would be displayed here</p>
          </div>
        </div>
      </div>

      <div className="performance-metrics">
        <h3 className="performance-metrics__title">Detailed Performance Metrics</h3>
        <p className="performance-metrics__subtitle">Comprehensive breakdown of academic performance indicators</p>

        <div className="metrics-grid">
          {(performanceMetrics || []).map((subject, idx) => (
            <div key={idx} className="metric-section">
              <h4 className="metric-section__title">{subject.name}</h4>
              <div className="metric-row">
                <span className="metric-row__label">Class Average</span>
                <span className="metric-row__value">{subject.classAverage}</span>
              </div>
              <div className="metric-row">
                <span className="metric-row__label">Highest Score</span>
                <span className="metric-row__value">{subject.highestScore}</span>
              </div>
              <div className="metric-row">
                <span className="metric-row__label">Pass Rate</span>
                <span className="metric-row__value">{subject.passRate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
