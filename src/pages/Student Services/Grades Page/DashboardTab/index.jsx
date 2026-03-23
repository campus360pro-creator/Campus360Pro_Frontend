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
const mockDashboardData = {
  stats: {
    totalStudents: { value: '1,247', subtitle: '+12% from last semester' },
    scheduledExams: { value: '24', subtitle: 'Next 7 days' },
    averageGPA: { value: '3.64', subtitle: '+0.12 from last term' },
    pendingGrades: { value: '8', subtitle: 'Require attention' }
  },
  topPerformers: [
    { rank: 1, name: "Alice Johnson", id: "STU001", gpa: 3.92 },
    { rank: 2, name: "Bob Smith", id: "STU002", gpa: 3.77 },
    { rank: 3, name: "Carol Davis", id: "STU003", gpa: 3.49 }
  ],
  recentResults: [
    { subject: "Biology", details: "2024-01-10 • Lab 301", status: "completed", statusLabel: "Graded" }
  ]
};

export default function DashboardTab() {
  const context = useOutletContext();
  const dashboardData = context?.mockGradesData?.dashboard || mockDashboardData;
  const stats = dashboardData.stats || {};
  const topPerformers = dashboardData.topPerformers || [];
  const recentResults = dashboardData.recentResults || [];
  const { totalStudents, scheduledExams, averageGPA, pendingGrades } = stats;

  return (
    <div className="dashboard">
      <div className="summary-cards">
        <div className="metric-card">
          <div className="metric-card__header">
            <Users className="metric-card__icon" />
            <span className="metric-card__label">Total Students</span>
          </div>
          <div className="metric-card__value">{totalStudents?.value || '0'}</div>
          <div className="metric-card__subtitle">{totalStudents?.subtitle || ''}</div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <Calendar className="metric-card__icon" />
            <span className="metric-card__label">Scheduled Exams</span>
          </div>
          <div className="metric-card__value">{scheduledExams?.value || '0'}</div>
          <div className="metric-card__subtitle">{scheduledExams?.subtitle || ''}</div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <TrendingUp className="metric-card__icon" />
            <span className="metric-card__label">Average GPA</span>
          </div>
          <div className="metric-card__value">{averageGPA?.value || '0'}</div>
          <div className="metric-card__subtitle">{averageGPA?.subtitle || ''}</div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <AlertCircle className="metric-card__icon" />
            <span className="metric-card__label">Pending Grades</span>
          </div>
          <div className="metric-card__value">{pendingGrades?.value || '0'}</div>
          <div className="metric-card__subtitle">{pendingGrades?.subtitle || ''}</div>
        </div>
      </div>

      <div className="dashboard__grid">
        <div className="content-card">
          <div className="content-card__header">
            <h3 className="content-card__title">Recent Exam Results</h3>
            <p className="content-card__subtitle">Latest completed examinations</p>
          </div>

          {(recentResults || []).map((result, idx) => (
            <div key={idx} className="exam-result">
              <div className="exam-result__info">
                <div className="exam-result__subject">{result.subject}</div>
                <div className="exam-result__details">{result.details}</div>
              </div>
              <div className="exam-result__status">
                <span className={`status-badge status-badge--${result.status}`}>{result.statusLabel}</span>
                <button className="icon-btn">
                  <Eye size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="content-card">
          <div className="content-card__header">
            <h3 className="content-card__title">Top Performers</h3>
            <p className="content-card__subtitle">Students with highest GPA</p>
          </div>

          <div className="performers-list">
            {(topPerformers || []).map((student) => (
              <div key={student.rank} className="performer-item">
                <div className="performer-item__rank">{student.rank}</div>
                <div className="performer-item__info">
                  <div className="performer-item__name">{student.name}</div>
                  <div className="performer-item__id">{student.id}</div>
                </div>
                <div className="performer-item__gpa">
                  <div className="performer-item__value">{student.gpa}</div>
                  <div className="performer-item__label">GPA</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
