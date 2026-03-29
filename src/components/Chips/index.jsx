import { Chip } from "@mui/material";

// 🎨 Color Config
const COLOR_MAP = {
  /** Surfaces with theme CSS variables — works in light and dark mode */
  muted: {
    bg: "var(--hover)",
    text: "var(--text-secondary)",
    border: "var(--border)",
  },
  primary: {
    bg: "#EEF2FF",
    text: "#4F46E5",
    border: "#C7D2FE",
  },
  info: {
    bg: "#E0F2FE",
    text: "#0284C7",
    border: "#BAE6FD",
  },
  danger: {
    bg: "#FEE2E2",
    text: "#DC2626",
    border: "#FCA5A5",
  },
  completed: {
    bg: "#DCFCE7",
    text: "#15803D",
    border: "#86EFAC",
  },
  yellow: {
    bg: "#FEF9C3",
    text: "#A16207",
    border: "#FDE047",
  },
};

// 📏 Size Config
const SIZE_MAP = {
  xs: { height: 20, fontSize: "10px", px: 0.8 },
  sm: { height: 24, fontSize: "12px", px: 1 },
  md: { height: 28, fontSize: "13px", px: 1.2 },
  lg: { height: 32, fontSize: "14px", px: 1.5 },
};

// 🔵 Border Radius
const ROUNDED_MAP = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "999px",
};

export default function ChipComponent({
  label,
  variant = "simple",
  colorScheme = "primary",
  size = "md",
  rounded = "md",
  startIcon,
  endIcon,
  onClick,
}) {
  const colors = COLOR_MAP[colorScheme] ?? COLOR_MAP.primary;
  const sizeStyle = SIZE_MAP[size];
  const radius = ROUNDED_MAP[rounded];

  return (
    <Chip
      label={label}
      icon={startIcon}
      deleteIcon={endIcon}
      onDelete={endIcon ? () => {} : undefined}
      onClick={onClick}
      sx={{
        height: sizeStyle.height,
        fontSize: sizeStyle.fontSize,
        px: sizeStyle.px,
        borderRadius: radius,
        fontWeight: 500,

        // 🎨 Colors
        backgroundColor:
          variant === "outlined" ? "transparent" : colors.bg,
        color: colors.text,
        border:
          variant === "outlined"
            ? `1px solid ${colors.border}`
            : "none",

        // ✨ Variants
        ...(variant === "hover" && {
          cursor: "pointer",
          "&:hover": {
            backgroundColor: colors.border,
          },
        }),

        ...(variant === "hoverWithLabel" && {
          cursor: "pointer",
          "&:hover": {
            backgroundColor: colors.border,
            "& .MuiChip-label": {
              textDecoration: "underline",
            },
          },
        }),

        ...(variant === "editable" && {
          border: `1px dashed ${colors.border}`,
        }),

        // Icons
        "& .MuiChip-icon": {
          color: colors.text,
        },
        "& .MuiChip-deleteIcon": {
          color: colors.text,
        },
      }}
    />
  );
}