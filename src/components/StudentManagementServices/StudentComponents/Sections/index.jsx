import React from 'react'
import './style.scss'

export default function ClassSections({ items, onSelect, onBack, title }) {
  return (
    <div className="class-sections">
      <div className="class-sections__header">
        <button className="class-sections__back" onClick={onBack}>← Back</button>
        <h3 className="class-sections__title">{title} • Sections</h3>
      </div>
      <div className="class-sections__grid">
        {items.map((sec) => (
          <button
            key={sec.id}
            className="class-sections__card"
            onClick={() => onSelect(sec)}
          >
            <div className="class-sections__name">Section {sec.name}</div>
            <div className="class-sections__meta">
              <div className="class-sections__row">
                <span className="class-sections__label">Capacity</span>
                <span className="class-sections__value">{sec.capacity}</span>
              </div>
              <div className="class-sections__row">
                <span className="class-sections__label">Enrolled</span>
                <span className="class-sections__value">{sec.enrolled}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}


