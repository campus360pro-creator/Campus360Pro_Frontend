import React from 'react'
import './style.scss'

export default function StudentCategories({ items, onSelect }) {
  return (
    <div className="student-categories">
      {items.map((cat) => (
        <div key={cat.id} className="student-categories__row-card">
          <div className="student-categories__left">
            <div className="student-categories__avatar">
              {cat.name.split(' ').map((w) => w[0]).join('').slice(0,2)}
            </div>
            <div className="student-categories__content">
              <div className="student-categories__name">{cat.name}</div>
              <div className="student-categories__chips">
                <span className="student-categories__chip">{cat.numClasses} Classes</span>
                <span className="student-categories__chip">{cat.sections} Sections</span>
                <span className="student-categories__chip">{cat.enrolled} Enrolled</span>
              </div>
            </div>
          </div>
          <button className="student-categories__cta" onClick={() => onSelect(cat)}>
            View Classes →
          </button>
        </div>
      ))}
    </div>
  )
}


