import React from "react";
import "./style.scss"
export default function FinancialStatCard({
  icon: Icon,
  title,
  value,
  statusText,
  periodType = "month",
  periodOptions = [],
  selectedPeriod,
  onChangePeriod,
  accent = "#ef4444",
}) {
  return (
    <div className="stat-card">
      <div className="stat-card__head">
        <div className="stat-card__title">
          {Icon ? <Icon size={18} className="stat-card__icon" /> : null}
          <span>{title}</span>
        </div>
        {periodOptions?.length > 0 ? (
          <select
            className="stat-card__period"
            value={selectedPeriod}
            onChange={(e) => onChangePeriod?.(e.target.value)}
            aria-label={`${title} period selector`}
          >
            {periodOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      <div className="stat-card__value" style={{ color: "#111827" }}>
        {value}
      </div>

      <div className={`stat-card__status stat-card__status--${periodType}`} style={{ color: accent }}>
        {statusText}
      </div>
    </div>
  );
}


