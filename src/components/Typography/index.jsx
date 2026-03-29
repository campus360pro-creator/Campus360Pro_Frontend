import React from "react";
import "./styles.scss";

export default function Typography({
  size = "md",
  weight = "regular",
  color = "default",
  customColor,
  as: Tag = "span",
  className = "",
  children,
}) {
  const classes = [
    "typography",
    `typography--size-${size}`,
    `typography--weight-${weight}`,
    !customColor && color !== "default" && `typography--color-${color}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      className={classes}
      style={customColor ? { color: customColor } : undefined}
    >
      {children}
    </Tag>
  );
}