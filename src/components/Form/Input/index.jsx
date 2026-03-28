import React, { useState, useEffect } from "react";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Eye, EyeOff } from "lucide-react";
import "./styles.scss";

const Input = ({
  label,
  placeholder,
  type = "text",
  onChange = () => null,
  name,
  value,
  className = "",
  maxLength,
  disabled = false,
  error,
  isRequired,
  regex,
  startIcon,
  endIcon,
  size = "md",
  debounce = 0, 
  ...rest
}) => {
  const [inputValue, setInputValue] = useState(value || "");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!debounce) return;

    const timer = setTimeout(() => {
      onChange(inputValue);
    }, debounce);

    return () => clearTimeout(timer);
  }, [inputValue]);

  // Sync external value
  useEffect(() => {
    setInputValue(value || "");
  }, [value]);

  const handleChange = (e) => {
    let val = e.target.value;

    if (regex && val && !regex.test(val)) return;
    if (maxLength && val.length > maxLength) return;

    if (!debounce) {
      onChange(type === "number" ? Number(val) || "" : val);
    }

    setInputValue(val);
  };

  const isPassword = type === "password";

  const finalType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : type === "textarea"
    ? undefined
    : type;

  const multiline = type === "textarea";

  const inputProps = {
    ...(startIcon && {
      startAdornment: (
        <InputAdornment position="start">{startIcon}</InputAdornment>
      ),
    }),

    ...(isPassword && {
      endAdornment: (
        <InputAdornment position="end">
          <IconButton
            onClick={() => setShowPassword((prev) => !prev)}
            edge="end"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </IconButton>
        </InputAdornment>
      ),
    }),

    ...(endIcon && !isPassword && {
      endAdornment: (
        <InputAdornment position="end">{endIcon}</InputAdornment>
      ),
    }),
  };

  return (
    <div className={`custom-input custom-input--${size} ${className}`}>
      {label && (
        <label className="custom-input__label">
          {label}
          {isRequired && <span className="custom-input__required">*</span>}
        </label>
      )}

      <TextField
        className={`custom-input__text-field ${
          error ? "custom-input__text-field--error" : ""
        }`}
        name={name}
        type={finalType}
        multiline={multiline}
        rows={multiline ? 3 : undefined}
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        error={!!error}
        helperText={error}
        InputProps={inputProps}
        inputProps={{ maxLength }}
        fullWidth
        {...rest}
      />
    </div>
  );
};

export default Input;