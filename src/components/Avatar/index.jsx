import React, { useMemo } from 'react';
import MuiAvatar from '@mui/material/Avatar';
import './style.scss';

const COLOR_PALETTE = [
  { bg: '#fef2f2', fg: '#ef4444' },
  { bg: '#ecfeff', fg: '#0f766e' },
  { bg: '#f5f3ff', fg: '#5b21b6' },
  { bg: '#fefce8', fg: '#92400e' },
  { bg: '#f0fdf4', fg: '#166534' },
  { bg: '#f1f5f9', fg: '#1d4ed8' }
];

const hashString = (value = '') =>
  value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

const getInitials = (value = '') => {
  if (!value) return '';
  const parts = value.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const second = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : '';
  return `${first}${second}`.toUpperCase();
};

const AppAvatar = ({
  name = '',
  initials,
  src,
  size = 40,
  colorIndex,
  className = '',
  sx = {},
  ...rest
}) => {
  const fallbackInitials = useMemo(
    () => initials || getInitials(name),
    [initials, name]
  );

  const palette = useMemo(() => {
    if (typeof colorIndex === 'number' && COLOR_PALETTE[colorIndex]) {
      return COLOR_PALETTE[colorIndex];
    }
    const indexSource = name || fallbackInitials || 'AA';
    const hashed = hashString(indexSource);
    return COLOR_PALETTE[hashed % COLOR_PALETTE.length];
  }, [colorIndex, fallbackInitials, name]);

  return (
    <MuiAvatar
      src={src}
      alt={name}
      className={`app-avatar ${className}`.trim()}
      sx={{
        width: size,
        height: size,
        fontWeight: 600,
        fontSize: Math.max(12, size / 2.6),
        textTransform: 'uppercase',
        bgcolor: palette.bg,
        color: palette.fg,
        ...sx
      }}
      {...rest}
    >
      {fallbackInitials}
    </MuiAvatar>
  );
};

export default AppAvatar;

