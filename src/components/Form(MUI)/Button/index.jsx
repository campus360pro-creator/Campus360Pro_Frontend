import React from 'react';
import { Button as MuiButton, CircularProgress } from '@mui/material';
import './style.scss';

function Button({
  variant = 'filled',
  color = 'primary',
  shape = 'square',
  icon = null,
  iconPosition = 'left',
  size = 'medium',
  onClick,
  children,
  className = '',
  weight = 'normal',
  disabled = false,
  loading = false,
  loadingText,
  startIcon,
  endIcon,
  type = 'button',
  ...rest
}) {
  // Map variant to MUI variant
  const muiVariant = variant === 'filled' ? 'contained' : variant === 'outlined' ? 'outlined' : 'text';

  // Map size to MUI size
  const muiSize = size === 'small' ? 'small' : size === 'large' ? 'large' : 'medium';

  // Determine button classes
  const buttonClasses = [
    'custom-button',
    `custom-button--${variant}`,
    `custom-button--${color}`,
    `custom-button--${shape}`,
    `custom-button--${size}`,
    `custom-button--weight-${weight}`,
    className
  ].filter(Boolean).join(' ');

  // Determine which icon to use (priority: startIcon/endIcon > icon with iconPosition)
  const getStartIcon = () => {
    if (loading) {
      return <CircularProgress size={16} sx={{ color: 'inherit' }} />;
    }
    if (startIcon) return startIcon;
    if (icon && iconPosition === 'left') return icon;
    return undefined;
  };

  const getEndIcon = () => {
    if (endIcon) return endIcon;
    if (icon && iconPosition === 'right') return icon;
    return undefined;
  };

  // Get MUI button props
  const muiButtonProps = {
    variant: muiVariant,
    size: muiSize,
    onClick: disabled || loading ? undefined : onClick,
    disabled: disabled || loading,
    type,
    className: buttonClasses,
    startIcon: getStartIcon(),
    endIcon: loading ? undefined : getEndIcon(),
    ...rest
  };

  return (
    <MuiButton {...muiButtonProps}>
      {loading && loadingText ? loadingText : children}
    </MuiButton>
  );
}

export default Button;
