import React from "react";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  FormControl,
  InputLabel,
} from "@mui/material";
import "./style.scss";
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
      handleAdd();
    }
  };
  const handleSelectChange = (e) => {
    const selectedValue = e.target.value;
    if (singleSelect && onChange) {
      // Single select mode: directly update the value
      onChange(selectedValue);
    } else if (selectedValue && onAddItem) {
      // Multi-select mode: add to list
      onAddItem(selectedValue);
      setInputValue("");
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
              onChange={handleSelectChange}
              displayEmpty
              renderValue={(selected) => {
                if (!selected || selected === "") {
                  // Find placeholder option
                  const placeholderOption = options.find((opt) => {
                    const optValue = typeof opt === "object" ? opt.value : opt;
                    return optValue === "";
                  });
                  if (placeholderOption) {
                    const placeholderLabel =
                      typeof placeholderOption === "object"
                        ? placeholderOption.label
                        : placeholderOption;
                    return (
                      <em style={{ color: "#9ca3af" }}>{placeholderLabel}</em>
                    );
                  }
                  return (
                    <em style={{ color: "#9ca3af" }}>{selectPlaceholder}</em>
                  );
                }
                // Find and return the selected option label
                const selectedOption = options.find((opt) => {
                  const optValue = typeof opt === "object" ? opt.value : opt;
                  return optValue === selected;
                });
                if (selectedOption) {
                  return typeof selectedOption === "object"
                    ? selectedOption.label
                    : selectedOption;
                }
                return selected;
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    "& .MuiMenuItem-root": {
                      "&:hover": {
                        backgroundColor: "rgba(220, 38, 38, 0.1)",
                      },
                      "&.Mui-selected": {
                        backgroundColor: "rgba(220, 38, 38, 0.15)",
                        "&:hover": {
                          backgroundColor: "rgba(220, 38, 38, 0.2)",
                        },
                      },
                    },
                  },
                },
              }}
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: error ? "#dc2626" : "#d1d5db",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: error ? "#dc2626" : "#9ca3af",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#dc2626",
                  boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)",
                },
                "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#dc2626",
                  boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)",
                },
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
        ) : (
          <TextField
            className="custom-list-input__text-field"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            error={!!error}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: error ? "#dc2626" : "#d1d5db",
                },
                "&:hover fieldset": {
                  borderColor: error ? "#dc2626" : "#9ca3af",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#dc2626",
                  boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)",
                },
                "&.Mui-error fieldset": {
                  borderColor: "#dc2626",
                  boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)",
                },
              },
            }}
            {...rest}
          />
        )}
        {!singleSelect && (
          <Button
            type="button"
            className="custom-list-input__add-btn"
            onClick={handleAdd}
            variant="contained"
            sx={{
              backgroundColor: "#dc2626",
              "&:hover": {
                backgroundColor: "#b91c1c",
              },
              textTransform: "none",
              padding: "10px 16px",
              fontSize: "14px",
              fontWeight: 500,
              borderRadius: "8px",
              whiteSpace: "nowrap",
              width: "100%",
            }}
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
