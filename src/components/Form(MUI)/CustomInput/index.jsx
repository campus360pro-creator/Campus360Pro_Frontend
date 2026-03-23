import React from 'react'
import { TextField, InputAdornment } from '@mui/material'
import './style.scss'

const CustomInput = ({
  label,
  placeholder,
  type = 'text',
  onChange = () => null,
  name,
  value,
  className = '',
  maxLength,
  disabled = false,
  error,
  isRequired,
  regex,
  startIcon,
  endIcon,
  height,
  ...rest
}) => {
  const handleChange = (e) => {
    const inputValue = e.target.value

    // Handle regex validation if provided
    if (regex && inputValue && !regex.test(inputValue)) {
      return // Don't update if regex doesn't match
    }

    // Handle maxLength
    if (maxLength && inputValue.length > maxLength) {
      return // Don't update if exceeds maxLength
    }

    // Handle number type
    if (type === 'number') {
      onChange(inputValue ? parseInt(inputValue) || 0 : 0)
    } else {
      onChange(inputValue)
    }
  }

  // Determine if we should use multiline (textarea)
  const multiline = type === 'textarea'
  const inputType = type === 'textarea' ? undefined : type === 'number' ? 'number' : type

  // Build InputProps for icons
  const inputProps = {}
  if (startIcon || endIcon) {
    inputProps.startAdornment = startIcon ? (
      <InputAdornment position="start">{startIcon}</InputAdornment>
    ) : null
    inputProps.endAdornment = endIcon ? (
      <InputAdornment position="end">{endIcon}</InputAdornment>
    ) : null
  }

  // Build className for TextField
  const textFieldClassName = `custom-input__text-field ${
    height ? 'custom-input__text-field--custom-height' : ''
  } ${error ? 'custom-input__text-field--error' : ''}`.trim()

  return (
    <div className={`custom-input ${className}`.trim()} style={{ width: '100%' }}>
      {label && (
        <label className="custom-input__label">
          <span className="custom-input__label-text">{label}</span>
          {isRequired && <span className="custom-input__required">*</span>}
        </label>
      )}
      <TextField
        className={textFieldClassName}
        name={name}
        type={inputType}
        multiline={multiline}
        rows={multiline ? 3 : undefined}
        value={value || ''}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        error={!!error}
        helperText={error || undefined}
        InputProps={startIcon || endIcon ? inputProps : undefined}
        sx={{
          '& .MuiOutlinedInput-root': {
            height: height || 'auto',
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

export default CustomInput