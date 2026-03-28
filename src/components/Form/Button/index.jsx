import React from "react";
import { Button as MuiButton, CircularProgress } from "@mui/material";
import "./styles.scss";

const Button = ({
  children,
  variant = "contained", // contained | outlined | text
  colorType = "primary", // primary | secondary | danger | success
  size = "md", // sm | md | lg
  fullWidth = false,
  loading = false,
  disabled = false,
  onClick,
  className = "",
  startIcon,
  endIcon,
  ...rest
}) => {
  const muiSize =
    size === "sm" ? "small" : size === "lg" ? "large" : "medium";

  return (
    <MuiButton
      variant={variant}
      size={muiSize}
      onClick={onClick}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      startIcon={loading ? undefined : startIcon}
      endIcon={loading ? undefined : endIcon}
      className={`custom-btn custom-btn--${colorType} custom-btn--${size} ${className}`}
      {...rest}
    >
      {loading ? <CircularProgress size={18} /> : children}
    </MuiButton>
  );
};

export default Button;