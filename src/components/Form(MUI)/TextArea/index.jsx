import React from 'react'
import { TextField } from '@mui/material'
import './style.scss'

const TextArea = ({
  label,
  placeholder,
  onChange = () => null,
  name,
  value,
  className = '',
  maxLength,
  disabled = false,
  error,
  isRequired,
  rows = 3,
  height,
  ...rest
}) => {
  const handleChange = (e) => {
    const inputValue = e.target.value

    // Handle maxLength
    if (maxLength && inputValue.length > maxLength) {
      return // Don't update if exceeds maxLength
    }

    onChange(inputValue)
  }

  // Build className for TextField
  const textFieldClassName = `custom-textarea__text-field ${
    height ? 'custom-textarea__text-field--custom-height' : ''
  } ${error ? 'custom-textarea__text-field--error' : ''}`.trim()

  return (
    <div className={`custom-textarea ${className}`.trim()} style={{ width: '100%' }}>
      {label && (
        <label className="custom-textarea__label">
          <span className="custom-textarea__label-text">{label}</span>
          {isRequired && <span className="custom-textarea__required">*</span>}
        </label>
      )}
      <TextField
        className={textFieldClassName}
        name={name}
        multiline
        rows={rows}
        value={value || ''}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        error={!!error}
        helperText={error || undefined}
        sx={{
          '& .MuiOutlinedInput-root': {
            ...(height && {
              '& textarea': {
                minHeight: height,
                height: height,
              },
            }),
          },
        }}
        inputProps={{
          maxLength: maxLength,
          ...rest.inputProps,
        }}
        {...rest}
      />
    </div>
  )
}

export default TextArea
