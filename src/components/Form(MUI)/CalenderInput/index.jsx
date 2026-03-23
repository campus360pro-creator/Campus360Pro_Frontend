import React from 'react';
import { TextField } from '@mui/material';
import './style.scss';

function CalenderInput({
  label = 'Date Range',
  mode = 'range', // 'single' or 'range'
  startDate = '',
  endDate = '',
  value = '', // For single date mode
  onStartDateChange = () => {},
  onEndDateChange = () => {},
  onChange = () => {}, // For single date mode
  className = '',
  ...rest
}) {
  const handleStartDateChange = (e) => {
    onStartDateChange(e.target.value);
  };

  const handleEndDateChange = (e) => {
    onEndDateChange(e.target.value);
  };

  const handleSingleDateChange = (e) => {
    onChange(e.target.value);
  };

  const isSingleMode = mode === 'single';
  const dateValue = isSingleMode ? value : startDate;

  const textFieldSx = {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      padding: '0',
      fontSize: '14px',
      color: '#1a1a1a',
      backgroundColor: '#ffffff',
      fontFamily: 'inherit',
      transition: 'all 0.2s ease',
      '& fieldset': {
        borderColor: '#d1d5db',
        borderWidth: '1px',
        borderRadius: '8px',
      },
      '&:hover fieldset': {
        borderColor: '#9ca3af',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#dc2626',
        borderWidth: '1px',
        boxShadow: '0 0 0 3px rgba(220, 38, 38, 0.1)',
      },
      '& input': {
        padding: '10px 12px',
        cursor: 'pointer',
      },
      '& input::-webkit-calendar-picker-indicator': {
        cursor: 'pointer',
        opacity: 0.6,
        '&:hover': {
          opacity: 1,
        },
      },
    },
  };

  return (
    <div className={`filter-group ${isSingleMode ? '' : 'filter-group--date-range'} ${className}`.trim()}>
      {label && <label className="filter-group__label">{label}</label>}
      <div className={`filter-group__date-inputs ${isSingleMode ? 'filter-group__date-inputs--single' : ''}`}>
        <TextField
          type="date"
          value={dateValue}
          onChange={isSingleMode ? handleSingleDateChange : handleStartDateChange}
          placeholder={isSingleMode ? "Date" : "Start Date"}
          className="filter-group__date-input-mui"
          InputLabelProps={{
            shrink: true,
          }}
          inputProps={{
            min: rest.min,
          }}
          sx={textFieldSx}
        />
        {!isSingleMode && <span className="filter-group__date-separator">to</span>}
        {!isSingleMode && (
          <TextField
            type="date"
            value={endDate}
            onChange={handleEndDateChange}
            placeholder="End Date"
            className="filter-group__date-input-mui"
            inputProps={{
              min: startDate || rest.min,
            }}
            InputLabelProps={{
              shrink: true,
            }}
            sx={textFieldSx}
          />
        )}
      </div>
    </div>
  );
}

export default CalenderInput;
