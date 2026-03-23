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
import "./style.scss"

export default function ReportsTab() {
  return (
   <div className="reports">
      <div className="reports__header">
        <div>
          <h2 className="reports__title">Academic Reports</h2>
          <p className="reports__subtitle">Generate comprehensive academic reports</p>
        </div>
      </div>

      <div className="report-cards">
        <div className="report-card">
          <div className="report-card__icon-wrapper">
            <FileText className="report-card__icon"/>
          </div>
          <h3 className="report-card__title">Report Cards</h3>
          <p className="report-card__description">Individual student report cards with grades and comments</p>
          <button className="btn btn--primary btn--full">Generate Report Cards</button>
        </div>

        <div className="report-card">
          <div className="report-card__icon-wrapper">
            <BarChart3 className="report-card__icon" />
          </div>
          <h3 className="report-card__title">Class Performance</h3>
          <p className="report-card__description">Overall class performance analytics and trends</p>
          <button className="btn btn--primary btn--full">View Analytics</button>
        </div>

        <div className="report-card">
          <div className="report-card__icon-wrapper">
            <TrendingUp className="report-card__icon" />
          </div>
          <h3 className="report-card__title">Progress Reports</h3>
          <p className="report-card__description">Student progress tracking over time</p>
          <button className="btn btn--primary btn--full">Generate Progress</button>
        </div>
      </div>

      <div className="report-generation">
        <h3 className="report-generation__title">Report Generation</h3>
        <p className="report-generation__subtitle">Customize and generate academic reports</p>

        <div className="report-generation__form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-group__label">Report Type</label>
              <select className="form-group__select">
                <option>Select report type</option>
                <option>Report Cards</option>
                <option>Progress Reports</option>
                <option>Performance Analysis</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-group__label">Time Period</label>
              <select className="form-group__select">
                <option>Select period</option>
                <option>Current Term</option>
                <option>Last Semester</option>
                <option>Academic Year</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-group__label">Format</label>
              <select className="form-group__select">
                <option>Select format</option>
                <option>PDF</option>
                <option>Excel</option>
                <option>CSV</option>
              </select>
            </div>
          </div>

          <div className="form-group form-group--full">
            <label className="form-group__label">Additional Options</label>
            <textarea 
              className="form-group__textarea"
              placeholder="Enter any specific requirements or comments for the report..."
              rows="4"
            />
          </div>

          <button className="btn btn--primary">
            <Download size={8} />
            Generate Report
          </button>
        </div>
      </div>
    </div>
  )
}
