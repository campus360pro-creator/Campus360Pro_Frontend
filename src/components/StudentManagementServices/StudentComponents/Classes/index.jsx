import React from 'react'
import BackBtn from '../../../BackBtn'
import './style.scss'

export default function StudentClasses({ items, onSelect, onBack, title }) {
  return (
    <div className="student-classes">
      <div className="student-classes__header">
        <BackBtn className="student-classes__back" onClick={onBack} />
        <h3 className="student-classes__title">{title}</h3>
      </div>
      <div className="student-classes__grid">
        {items.map((cls) => (
          <button
            key={cls.id}
            className="student-classes__card"
            onClick={() => onSelect(cls)}
          >
            <div className="student-classes__name">{cls.name}</div>
            <div className="student-classes__meta">
              <div className="student-classes__row">
                <span className="student-classes__label">Sections</span>
                <span className="student-classes__value">{cls.sections}</span>
              </div>
              <div className="student-classes__row">
                <span className="student-classes__label">Total Capacity</span>
                <span className="student-classes__value">{cls.capacity}</span>
              </div>
              <div className="student-classes__row">
                <span className="student-classes__label">Enrolled</span>
                <span className="student-classes__value">{cls.enrolled}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}


