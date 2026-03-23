import React from 'react'
import BackBtn from '../../BackBtn'
import './style.scss'

export default function TeacherSections({ items, onSelect, onBack, title }) {
  return (
    <div className="teacher-sections">
      <div className="teacher-sections__header">
        <BackBtn className="teacher-sections__back" onClick={onBack} />
        <h3 className="teacher-sections__title">{title} • Teachers</h3>
      </div>
      <div className="teacher-sections__grid">
        {items.map((section) => (
          <button
            key={section.id}
            className="teacher-sections__card"
            onClick={() => onSelect(section)}
          >
            <div className="teacher-sections__name">{section.name}</div>
            <div className="teacher-sections__meta">
              <div className="teacher-sections__row">
                <span className="teacher-sections__label">Teachers</span>
                <span className="teacher-sections__value">{section.teacherCount}</span>
              </div>
              <div className="teacher-sections__row">
                <span className="teacher-sections__label">Active</span>
                <span className="teacher-sections__value">{section.activeCount} </span>
              </div>
              <div className="teacher-sections__row">
                <span className="teacher-sections__label">Subjects</span>
                <span className="teacher-sections__value">{section.subjectCount}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
