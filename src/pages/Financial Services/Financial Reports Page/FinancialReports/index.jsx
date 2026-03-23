import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TabBar from "../../../../components/TabBar"
import KeyMetricsStats from '../../../../components/FinancilServicesComponents/FinancialReportsComponent/KeyMetricsStats';
import CalenderInput from '../../../../components/Form(MUI)/CalenderInput';
import './style.scss';

// Mock data for stats calculation - in a real app, this would come from an API
const mockReports = {
    keyMetrics: {
      dailyCollection: { value: '$25,000', change: '+12.5%', direction: 'up' },
      monthlyCollection: { value: '$750,000', change: '+8.2%', direction: 'up' },
      pendingDues: { value: '$125,000', change: '-5.1%', direction: 'down' },
      netProfit: { value: '$250,000', change: '+15.8%', direction: 'up' },
      yearlyCollection: { value: '$9,000,000', subtitle: 'Year to date', change: '+15.8% from last year', direction: 'up' },
    },
    overview: {
      revenueVsExpenses: [
        { month: 'Jan', revenue: 850000, expense: 280000 },
        { month: 'Feb', revenue: 720000, expense: 295000 },
        { month: 'Mar', revenue: 680000, expense: 310000 },
        { month: 'Apr', revenue: 790000, expense: 285000 },
        { month: 'May', revenue: 850000, expense: 320000 },
        { month: 'Jun', revenue: 750000, expense: 290000 }
      ],
      distribution: [
        { label: 'Tuition Fees', value: 65 },
        { label: 'Transport Fees', value: 20 },
        { label: 'Other Fees', value: 15 }
      ]
    },
    collections: {
      daily: { value: '$25,000', subtitle: "Today's total", change: '+12.5% from yesterday', direction: 'up' },
      monthly: { value: '$750,000', subtitle: "This month's total", change: '+18.2% from last month', direction: 'up' },
      yearly: { value: '$9,000,000', subtitle: 'Year to date', change: '+15.8% from last year', direction: 'up' },
      breakdown: [
        { label: 'Tuition Fees', percent: 65, value: '$487,500' },
        { label: 'Transport Fees', percent: 20, value: '$150,000' },
        { label: 'Library & Lab Fees', percent: 15, value: '$112,500' }
      ]
    },
    expenses: {
      salary: { value: '$180,000', subtitle: 'Monthly salaries', badge: '72% of budget' },
      advances: { value: '$25,000', subtitle: 'Staff advances', badge: '8 pending' },
      others: { value: '$45,000', subtitle: 'Utilities & maintenance', change: '-6.2% from last month' },
      breakdown: [
        { label: 'Staff Salaries', percent: 72, value: '$180,000' },
        { label: 'Utilities & Maintenance', percent: 18, value: '$45,000' },
        { label: 'Advance Payments', percent: 10, value: '$25,000' }
      ]
    },
    pending: {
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
    },
    pl: {
      cards: {
        grossProfit: { value: '$500,000', subtitle: 'This month', change: '+18.2% from last month' },
        netProfit: { value: '$250,000', subtitle: 'After all expenses', change: '+15.8% from last month' },
        profitMargin: { value: '33.3%', subtitle: 'Net margin', badge: 'Healthy margin' }
      },
      revenue: {
        total: '$750,000',
        items: [
          { label: 'Tuition Fees', value: '$487,500' },
          { label: 'Transport Fees', value: '$150,000' },
          { label: 'Other Fees', value: '$112,500' }
        ]
      },
      expenses: {
        total: '$250,000',
        items: [
          { label: 'Staff Salaries', value: '$180,000' },
          { label: 'Utilities', value: '$25,000' },
          { label: 'Maintenance', value: '$20,000' },
          { label: 'Other Expenses', value: '$25,000' }
        ]
      },
      netProfit: '$250,000'
    }
  };

export default function FinancialReports() {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    class: 'All Classes',
    department: 'All Departments',
    feeType: 'All Fee Types',
    currency: 'USD ($)'
  });

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'collections', label: 'Collections' },
    { id: 'expenses', label: 'Expenses' },
    { id: 'pending', label: 'Pending Dues' },
    { id: 'pl', label: 'P&L Statement' }
  ];

  return (
    <div className="accounting-reports">
      <div className="accounting-reports__header">
        <div className="accounting-reports__title-section">
          <h1 className="accounting-reports__title">Accounting Reports</h1>
          <p className="accounting-reports__subtitle">Comprehensive financial reporting and analytics</p>
        </div>
        <div className="accounting-reports__actions">
          <button className="btn btn--primary">Generate Report</button>
          <button className="btn btn--secondary">Excel</button>
          <button className="btn btn--secondary">PDF</button>
        </div>
      </div>

      <div className="report-filters">
        <div className="report-filters__header">
          <span className="report-filters__title">Report Filters</span>
        </div>
        <div className="report-filters__grid">
          <CalenderInput
            label="Date Range"
            startDate={filters.startDate}
            endDate={filters.endDate}
            onStartDateChange={(value) => setFilters({...filters, startDate: value})}
            onEndDateChange={(value) => setFilters({...filters, endDate: value})}
          />
          <div className="filter-group">
            <label className="filter-group__label">Class</label>
            <select className="filter-group__select" value={filters.class} onChange={(e) => setFilters({...filters, class: e.target.value})}>
              <option>All Classes</option>
              <option>Grade 1-3</option>
              <option>Grade 4-6</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-group__label">Department</label>
            <select className="filter-group__select" value={filters.department} onChange={(e) => setFilters({...filters, department: e.target.value})}>
              <option>All Departments</option>
              <option>Primary</option>
              <option>Secondary</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-group__label">Fee Type</label>
            <select className="filter-group__select" value={filters.feeType} onChange={(e) => setFilters({...filters, feeType: e.target.value})}>
              <option>All Fee Types</option>
              <option>Tuition</option>
              <option>Transport</option>
            </select>
          </div>
 
        </div>
      </div>

      <KeyMetricsStats metrics={mockReports.keyMetrics}/>

      <div className="financial-report__tabs">
        <TabBar tabs={tabs}/>
      </div>

      {/* Tab Content — now routed */}
      <div className="tab-content">
        <Outlet context={{ mockReports }} />
      </div>

      {/* <div className="tab-content">
        {renderTabContent()}
      </div> */}
    </div>
  );
};

