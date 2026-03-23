import React from 'react'
import { TrendingUp, DollarSign, PieChart } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import "./style.scss"

// Mock data - in a real app, this would come from an API or state management
const mockPLData = {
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
};

export default function PLStatementTab() {
  const context = useOutletContext();
  const data = context?.mockReports?.pl || mockPLData;
  const { cards, revenue, expenses, netProfit } = data || {};

  return (
    <div className="pl-statement">
      <div className="pl-statement__cards">
        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Gross Profit</span>
            <TrendingUp className="metric-card__icon" />
          </div>
          <div className="metric-card__value metric-card__value--success">{cards?.grossProfit?.value}</div>
          <div className="metric-card__subtitle">{cards?.grossProfit?.subtitle}</div>
          <div className="metric-card__change metric-card__change--positive">
            <TrendingUp size={14} /> {cards?.grossProfit?.change}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Net Profit</span>
            <DollarSign className="metric-card__icon" />
          </div>
          <div className="metric-card__value metric-card__value--success">{cards?.netProfit?.value}</div>
          <div className="metric-card__subtitle">{cards?.netProfit?.subtitle}</div>
          <div className="metric-card__change metric-card__change--positive">
            <TrendingUp size={14} /> {cards?.netProfit?.change}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Profit Margin</span>
            <PieChart className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{cards?.profitMargin?.value}</div>
          <div className="metric-card__subtitle">{cards?.profitMargin?.subtitle}</div>
          <div className="metric-card__badge metric-card__badge--success">{cards?.profitMargin?.badge}</div>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-card__header">
          <h3 className="detail-card__title">Profit & Loss Statement</h3>
          <p className="detail-card__subtitle">Detailed financial performance overview</p>
        </div>
        <div className="pl-table">
          <div className="pl-table__section">
            <div className="pl-table__header">
              <h4 className="pl-table__title">Revenue</h4>
              <span className="pl-table__value pl-table__value--large">{revenue?.total}</span>
            </div>
            {(revenue?.items || []).map((row, idx) => (
              <div className="pl-table__row" key={`rev-${idx}`}>
                <span className="pl-table__label">{row.label}</span>
                <span className="pl-table__value">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="pl-table__section">
            <div className="pl-table__header">
              <h4 className="pl-table__title">Operating Expenses</h4>
              <span className="pl-table__value pl-table__value--large pl-table__value--expense">{expenses?.total}</span>
            </div>
            {(expenses?.items || []).map((row, idx) => (
              <div className="pl-table__row" key={`exp-${idx}`}>
                <span className="pl-table__label">{row.label}</span>
                <span className="pl-table__value">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="pl-table__footer">
            <div className="pl-table__total">
              <span className="pl-table__total-label">Net Profit</span>
              <span className="pl-table__total-value">{netProfit}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
