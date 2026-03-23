import React from 'react'
import './style.scss'

export default function BackBtn({
  onClick,
  label = 'Back',
  className = '',
  icon = '←',
  showIcon = true,
  type = 'button',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`back-btn${className ? ` ${className}` : ''}`}
      onClick={onClick}
      {...rest}
    >
      {showIcon && <span className="back-btn__icon" aria-hidden="true">{icon}</span>}
      <span className="back-btn__label">{children ?? label}</span>
    </button>
  )
}

