import React, { useMemo, useState } from "react";
import "./style.scss";

const StatsGrid = ({ data }) => {
  return (
    <div className="stats-grid">
      {data.map(({ id, title, value, change, isPositive, icon: Icon }) => {
        const [selectedOption, setSelectedOption] = useState("default");

        const { displayValue, displayChange, options } = useMemo(() => {
          // Default values (no filter)
          const base = { displayValue: value, displayChange: change, options: [] };

          if (title === "Pending Fees") {
            const termOptions = [
              { key: "default", label: "All Terms" },
              { key: "t1", label: "Term 1" },
              { key: "t2", label: "Term 2" },
              { key: "t3", label: "Term 3" },
            ];

            const valuesByKey = {
              default: { v: value, c: change },
              t1: { v: "₹1,05,000", c: "-5% from last week" },
              t2: { v: "₹82,000", c: "+2% from last week" },
              t3: { v: "₹58,000", c: "-1% from last week" },
            };

            const selected = valuesByKey[selectedOption] || valuesByKey.default;
            return {
              displayValue: selected.v,
              displayChange: selected.c,
              options: termOptions,
            };
          }

          if (title === "Monthly Collection") {
            const monthOptions = [
              { key: "default", label: "This Month" },
              { key: "jan", label: "Jan" },
              { key: "feb", label: "Feb" },
              { key: "mar", label: "Mar" },
              { key: "apr", label: "Apr" },
            ];

            const valuesByKey = {
              default: { v: value, c: change },
              jan: { v: "₹7,40,000", c: "+9% from Dec" },
              feb: { v: "₹8,10,000", c: "+5% from Jan" },
              mar: { v: "₹8,65,000", c: "+7% from Feb" },
              apr: { v: "₹9,10,000", c: "+3% from Mar" },
            };

            const selected = valuesByKey[selectedOption] || valuesByKey.default;
            return {
              displayValue: selected.v,
              displayChange: selected.c,
              options: monthOptions,
            };
          }

          return base;
        }, [title, value, change, selectedOption]);

        return (
          <div className="stat-card" key={id}>
            <div className="stat-card__header">
              <div className="stat-grid-header">
                <h3 className="stat-card__title">{title}</h3>

                {options.length > 0 && (
                  <select
                    className="stat-card__filter"
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                  >
                    {options.map((o) => (
                      <option key={o.key} value={o.key}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <Icon className="stat-card__icon" size={20} />
            </div>
            <div className="stat-card__value">{displayValue}</div>
            <div
              className={`stat-card__change ${isPositive ? "positive" : "negative"}`}
            >
              {displayChange}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsGrid;
