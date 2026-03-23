import { TrendingUp, TrendingDown, DollarSign, Clock, PieChart } from 'lucide-react';
import { useState } from 'react';
import "./style.scss"

export default function KeyMetricsStats({ metrics }) {
  const {
    dailyCollection,
    monthlyCollection,
    pendingDues,
    netProfit,
    yearlyCollection
  } = metrics || {};

  const [dailyPeriod, setDailyPeriod] = useState('Today');
  const [monthlyPeriod, setMonthlyPeriod] = useState('This Month');
  const [yearlyPeriod, setYearlyPeriod] = useState('This Year');
  const [pendingPeriod, setPendingPeriod] = useState('All');

  return (
    <div className="key-metrics">
      <div className="key-metrics__cards">
        <div className="metric-card">
          <div className="metric-card__header">
            <div className="metric-card__header-content">
              <span className="metric-card__label">Daily Collection</span>
              <select 
                className="metric-card__dropdown"
                value={dailyPeriod}
                onChange={(e) => setDailyPeriod(e.target.value)}
              >
                <option value="Today">Today</option>
                <option value="Yesterday">Yesterday</option>
                <option value="Last 7 Days">Last 7 Days</option>
              </select>
            </div>
            <DollarSign className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{dailyCollection?.value}</div>
          <div className={`metric-card__change ${dailyCollection?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {dailyCollection?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {dailyCollection?.change}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <div className="metric-card__header-content">
              <span className="metric-card__label">Monthly Collection</span>
              <select 
                className="metric-card__dropdown"
                value={monthlyPeriod}
                onChange={(e) => setMonthlyPeriod(e.target.value)}
              >
                <option value="This Month">This Month</option>
                <option value="Last Month">Last Month</option>
                <option value="Last 3 Months">Last 3 Months</option>
              </select>
            </div>
            <PieChart className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{monthlyCollection?.value}</div>
          <div className={`metric-card__change ${monthlyCollection?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {monthlyCollection?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {monthlyCollection?.change}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <div className="metric-card__header-content">
              <span className="metric-card__label">Pending Dues</span>
              <select 
                className="metric-card__dropdown"
                value={pendingPeriod}
                onChange={(e) => setPendingPeriod(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Overdue">Overdue</option>
                <option value="Due Soon">Due Soon</option>
              </select>
            </div>
            <Clock className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{pendingDues?.value}</div>
          <div className={`metric-card__change ${pendingDues?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {pendingDues?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {pendingDues?.change}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">Net Profit</span>
            <TrendingUp className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{netProfit?.value}</div>
          <div className={`metric-card__change ${netProfit?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {netProfit?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {netProfit?.change}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card__header">
            <div className="metric-card__header-content">
              <span className="metric-card__label">Yearly Collections</span>
              <select 
                className="metric-card__dropdown"
                value={yearlyPeriod}
                onChange={(e) => setYearlyPeriod(e.target.value)}
              >
                <option value="This Year">This Year</option>
                <option value="Last Year">Last Year</option>
                <option value="Last 2 Years">Last 2 Years</option>
              </select>
            </div>
            <TrendingUp className="metric-card__icon" />
          </div>
          <div className="metric-card__value">{yearlyCollection?.value}</div>
          {yearlyCollection?.subtitle && (
            <div className="metric-card__subtitle">{yearlyCollection?.subtitle}</div>
          )}
          <div className={`metric-card__change ${yearlyCollection?.direction === 'up' ? 'metric-card__change--positive' : 'metric-card__change--negative'}`}>
            {yearlyCollection?.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {yearlyCollection?.change}
          </div>
        </div>
        
      </div>
    </div>
  )
}
