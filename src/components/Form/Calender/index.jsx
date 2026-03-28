import React from "react";
import { TextField } from "@mui/material";
import "./styles.scss";

function CalenderInput({
  label = "Date Range",
  mode = "range",
  startDate = "",
  endDate = "",
  value = "",
  onStartDateChange = () => {},
  onEndDateChange = () => {},
  onChange = () => {},
  className = "",
  size = "md",
  isRequired = false,
  ...rest
}) {
  const isSingleMode = mode === "single";

  return (
    <div
      className={`calendar-input calendar-input--${size} ${
        isSingleMode ? "" : "calendar-input--range"
      } ${className}`}
    >
      {label && (
        <label className="calendar-input__label">
          {label}{" "}
          {isRequired && <span className="calendar-input__required">*</span>}
        </label>
      )}

      <div className="calendar-input__wrapper">
        <TextField
          type="date"
          value={isSingleMode ? value : startDate}
          onChange={
            isSingleMode
              ? (e) => onChange(e.target.value)
              : (e) => onStartDateChange(e.target.value)
          }
          className="calendar-input__field"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: rest.min }}
          fullWidth
        />

        {!isSingleMode && (
          <>
            <span className="calendar-input__separator">to</span>

            <TextField
              type="date"
              value={endDate}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="calendar-input__field"
              inputProps={{ min: startDate || rest.min }}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </>
        )}
      </div>
    </div>
  );
}

export default CalenderInput;
