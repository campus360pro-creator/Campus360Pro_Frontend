import React from "react";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import "./styles.scss";
import Button from "../Button";
const CustomListInput = ({
  label,
  type = "text", // 'text' or 'select'
  value,
  listItems = [],
  onAddItem,
  onRemoveItem,
  onChange, // For single select mode
  error,
  options = [],
  placeholder = "",
  addButtonText = "Add",
  isRequired = false,
  singleSelect = false, // New prop for single select mode (no chips, no add button)
  className = "",
  ...rest
}) => {
  const [inputValue, setInputValue] = React.useState("");
  const handleAdd = () => {
    if (inputValue.trim()) {
      onAddItem(inputValue.trim());
      setInputValue("");
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();

      if (type === "text") {
        handleAdd();
      }

      if (type === "select" && inputValue) {
        onAddItem(inputValue);
        setInputValue("");
      }
    }
  };
  const handleSelectChange = (e) => {
    const selectedValue = e.target.value;

    if (singleSelect && onChange) {
      onChange(selectedValue);
    } else if (selectedValue && onAddItem) {
      onAddItem(selectedValue); // immediate add
    }
  };
  const selectPlaceholder =
    placeholder ||
    (label ? `Choose ${label.replace(/^Select\s+/i, "")}` : "Select an option");

  // For single select, use the value prop directly
  const selectValue = singleSelect ? value || "" : inputValue;
  return (
    <div className={`custom-list-input ${className}`.trim()}>
      {label && (
        <label className="custom-list-input__label">
          <span className="custom-list-input__label-text">
            {label}
            {isRequired && (
              <span className="custom-list-input__required">*</span>
            )}
          </span>
        </label>
      )}

      <div
        className={`custom-list-input__input-container ${
          singleSelect
            ? "custom-list-input__input-container--single-select"
            : ""
        } ${
          type === "text" && !singleSelect
            ? "custom-list-input__input-container--text-row"
            : ""
        }`.trim()}
      >
        {type === "select" ? (
          <FormControl
            fullWidth
            className="custom-list-input__select"
            error={!!error}
          >
            <Select
              value={selectValue}
              onKeyDown={handleKeyPress}
              onChange={handleSelectChange}
              displayEmpty
              className="custom-list-input__select-field"
              renderValue={(selected) => {
                if (!selected) {
                  const placeholderOption = options.find((opt) => {
                    const val = typeof opt === "object" ? opt.value : opt;
                    return val === "";
                  });

                  const label = placeholderOption
                    ? typeof placeholderOption === "object"
                      ? placeholderOption.label
                      : placeholderOption
                    : selectPlaceholder;

                  return (
                    <span className="custom-list-input__placeholder">
                      {label}
                    </span>
                  );
                }

                const selectedOption = options.find((opt) => {
                  const val = typeof opt === "object" ? opt.value : opt;
                  return val === selected;
                });

                return typeof selectedOption === "object"
                  ? selectedOption.label
                  : selected;
              }}
            >
              {options.map((option) => {
                const optionValue =
                  typeof option === "object" ? option.value : option;
                const optionLabel =
                  typeof option === "object" ? option.label : option;
                return (
                  <MenuItem
                    key={optionValue}
                    value={optionValue}
                    disabled={singleSelect && optionValue === ""}
                  >
                    {optionValue === "" && !singleSelect ? (
                      <em>{optionLabel}</em>
                    ) : (
                      optionLabel
                    )}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        ) : singleSelect ? (
          <TextField
            className="custom-list-input__text-field"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            error={!!error}
            fullWidth
            {...rest}
          />
        ) : (
          <div className="custom-list-input__text-field-wrap">
            <TextField
              className="custom-list-input__text-field"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={placeholder}
              error={!!error}
              fullWidth
              {...rest}
            />
          </div>
        )}
        {!singleSelect && (
          <Button
            onClick={handleAdd}
            size="sm"
          >
            {addButtonText}
          </Button>
        )}
      </div>
      {!singleSelect && (
        <div className="custom-list-input__list">
          {listItems.map((item, index) => (
            <span key={index} className="custom-list-input__tag">
              {item}
              <button
                type="button"
                onClick={() => onRemoveItem(index)}
                className="custom-list-input__remove"
                aria-label="Remove item"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      {error && (
        <div style={{ marginTop: "2px" }}>
          <span className="custom-list-input__error">{error}</span>
        </div>
      )}
    </div>
  );
};
export default CustomListInput;
