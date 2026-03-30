import React from "react";
import MuiLink from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";
import "./styles.scss";

export default function Typography({
  size = "md",
  weight = "regular",
  color = "default",
  customColor,
  as: Tag = "span",
  className = "",
  to,
  href,
  underline,
  target,
  rel,
  sx,
  link = false,
  children,
  ...rest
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

  const shouldRenderAsLink = link || Boolean(to || href);
  const LinkTag = shouldRenderAsLink ? MuiLink : Tag;

  const linkProps = {};
  if (shouldRenderAsLink) {
    if (to) {
      linkProps.component = RouterLink;
      linkProps.to = to;
    }
    if (href) linkProps.href = href;
    if (underline) linkProps.underline = underline;
    if (target) linkProps.target = target;
    if (rel) linkProps.rel = rel;
    if (sx) linkProps.sx = sx;
  }

  return (
    <LinkTag
      className={classes}
      style={customColor ? { color: customColor } : undefined}
      {...linkProps}
      {...rest}
    >
      {children}
    </LinkTag>
  );
}