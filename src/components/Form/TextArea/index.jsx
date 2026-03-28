import React from 'react'
import { TextField } from '@mui/material'
import './styles.scss'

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
  inputProps: inputPropsFromRest,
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

  const heightPx =
    height != null && height !== ''
      ? typeof height === 'number'
        ? `${height}px`
        : String(height)
      : null

  // Build className for TextField
  const textFieldClassName = `custom-textarea__text-field ${
    heightPx ? 'custom-textarea__text-field--custom-height' : ''
  } ${error ? 'custom-textarea__text-field--error' : ''}`.trim()

  const inputPropsMerged = {
    maxLength: maxLength,
    ...inputPropsFromRest,
    ...(heightPx && {
      style: {
        ...(typeof inputPropsFromRest?.style === 'object' &&
        inputPropsFromRest.style !== null
          ? inputPropsFromRest.style
          : {}),
        minHeight: heightPx,
        height: heightPx,
        boxSizing: 'border-box',
      },
    }),
  }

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
        rows={heightPx ? 1 : rows}
        value={value || ''}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        error={!!error}
        helperText={error || undefined}
        sx={
          heightPx
            ? {
                '& .MuiOutlinedInput-root': {
                  alignItems: 'flex-start',
                },
              }
            : undefined
        }
        inputProps={inputPropsMerged}
        {...rest}
      />
    </div>
  )
}

export default TextArea
