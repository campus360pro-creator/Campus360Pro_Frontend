import { Avatar } from "@mui/material";

// 🎨 Generate initials from name
const getInitials = (name = "") => {
  const words = name.trim().split(" ");
  if (words.length === 1) return words[0][0]?.toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

// 🎨 Size map
const SIZE_MAP = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 56,
};

// 🔵 Shape map
const SHAPE_MAP = {
  circle: "50%",
  rounded: "8px",
  square: "0px",
};

export default function AvatarComponent({
  name = "User",
  size = "md",
  shape = "circle",
  bgColor,
  textColor = "#fff",
}) {
  const dimension = SIZE_MAP[size] || SIZE_MAP.md;
  const borderRadius = SHAPE_MAP[shape];

  return (
    <Avatar
      sx={{
        width: dimension,
        height: dimension,
        fontSize: dimension / 2.5,
        bgcolor: bgColor || "primary.main",
        color: textColor,
        borderRadius,
      }}
    >
      {getInitials(name)}
    </Avatar>
  );
}