import React, { useState, useMemo } from "react";
import CustomListInput from "../../Form(MUI)/CustomListInput(Select)";
import "./style.scss";

const TERM_OPTIONS = [
  { value: "", label: "Select Term" },
  { value: "all", label: "All Terms" },
  { value: "t1", label: "Term 1" },
  { value: "t2", label: "Term 2" },
  { value: "t3", label: "Term 3" },
];

// Dummy data for different terms
const TERM_DATA = {
  "": {
    stats: [
      { label: "Fees Collected", value: "0%", type: "collected" },
      { label: "Pending", value: "0%", type: "pending" },
      { label: "Overdue", value: "0%", type: "overdue" },
    ],
    collections: [],
  },
  all: {
    stats: [
      { label: "Fees Collected", value: "78%", type: "collected" },
      { label: "Pending", value: "15%", type: "pending" },
      { label: "Overdue", value: "7%", type: "overdue" },
    ],
    collections: [
      { day: "Monday", amount: "₹45,000" },
      { day: "Tuesday", amount: "₹52,500" },
      { day: "Wednesday", amount: "₹38,200" },
      { day: "Thursday", amount: "₹61,800" },
      { day: "Friday", amount: "₹49,300" },
      { day: "Saturday", amount: "₹33,100" },
    ],
  },
  t1: {
    stats: [
      { label: "Fees Collected", value: "85%", type: "collected" },
      { label: "Pending", value: "10%", type: "pending" },
      { label: "Overdue", value: "5%", type: "overdue" },
    ],
    collections: [
      { day: "Monday", amount: "₹28,500" },
      { day: "Tuesday", amount: "₹32,000" },
      { day: "Wednesday", amount: "₹24,800" },
      { day: "Thursday", amount: "₹35,200" },
      { day: "Friday", amount: "₹29,600" },
    ],
  },
  t2: {
    stats: [
      { label: "Fees Collected", value: "72%", type: "collected" },
      { label: "Pending", value: "20%", type: "pending" },
      { label: "Overdue", value: "8%", type: "overdue" },
    ],
    collections: [
      { day: "Monday", amount: "₹18,200" },
      { day: "Tuesday", amount: "₹22,500" },
      { day: "Wednesday", amount: "₹16,400" },
      { day: "Thursday", amount: "₹26,600" },
      { day: "Friday", amount: "₹19,700" },
      { day: "Saturday", amount: "₹14,300" },
    ],
  },
  t3: {
    stats: [
      { label: "Fees Collected", value: "65%", type: "collected" },
      { label: "Pending", value: "25%", type: "pending" },
      { label: "Overdue", value: "10%", type: "overdue" },
    ],
    collections: [
      { day: "Monday", amount: "₹12,800" },
      { day: "Tuesday", amount: "₹15,500" },
      { day: "Wednesday", amount: "₹11,200" },
      { day: "Thursday", amount: "₹18,900" },
      { day: "Friday", amount: "₹13,400" },
    ],
  },
};

export default function FinancialOverview({ data }) {
  const [selectedTerm, setSelectedTerm] = useState("all");

  // Get data based on selected term, fallback to prop data if provided
  const displayData = useMemo(() => {
    const termData = TERM_DATA[selectedTerm] || TERM_DATA["all"];
    return {
      stats: termData.stats,
      collections: data && data.length > 0 ? data : termData.collections,
    };
  }, [selectedTerm, data]);

  return (
    <div className="financial">
      <div className="financial__header">
        <h2 className="financial__title">Financial Overview</h2>
        <div>
          <CustomListInput
            type="select"
            value={selectedTerm}
            onChange={setSelectedTerm}
            options={TERM_OPTIONS}
            singleSelect={true}
            className="financial__term-select"
          />
        </div>
      </div>

      <div className="financial__stats">
        {displayData.stats.map((item) => (
          <div key={item.type} className="financial__stat">
            <div
              className={`financial__percentage financial__percentage--${item.type}`}
            >
              {item.value}
            </div>
            <div className="financial__label">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="financial__collections">
        <h3 className="financial__subtitle">Recent Collections</h3>
        <div className="collections">
          {displayData.collections.length > 0 ? (
            displayData.collections.map((collection, index) => (
              <div key={index} className="collections__item">
                <span className="collections__day">{collection.day}</span>
                <span className="collections__amount">{collection.amount}</span>
              </div>
            ))
          ) : (
            <div className="collections__item">
              <span className="collections__day" style={{ color: "#9ca3af" }}>
                No collections data available
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
