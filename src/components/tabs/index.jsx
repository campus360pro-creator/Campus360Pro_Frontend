import React, { useCallback, useState } from "react";
import { Box, Tab, Tabs as MuiTabs } from "@mui/material";
import "./styles.scss";

/**
 * @typedef {Object} TabItem
 * @property {string|number} value
 * @property {React.ReactNode} label
 * @property {boolean} [disabled]
 * @property {React.ReactNode} [icon]
 */

/**
 * MUI Tabs wrapper. Controlled: pass `value` + `onChange`. Uncontrolled: pass `defaultValue` (falls back to first item).
 *
 * @param {TabItem[]} items
 * @param {string|number} [value]
 * @param {string|number} [defaultValue]
 * @param {(event: React.SyntheticEvent, newValue: string|number) => void} [onChange]
 * @param {"primary"|"secondary"|"inherit"} [textColor]
 * @param {"primary"|"secondary"|"inherit"} [indicatorColor]
 * @param {string} [ariaLabel]
 * @param {"standard"|"scrollable"|"fullWidth"} [variant]
 * @param {boolean} [centered]
 */
export default function Tabs({
  items = [],
  value: valueProp,
  defaultValue,
  onChange,
  textColor = "primary",
  indicatorColor = "primary",
  ariaLabel = "tabs",
  variant = "standard",
  centered = false,
  scrollButtons = "auto",
  allowScrollButtonsMobile = true,
  className = "",
  sx = {},
  tabsClassName = "",
  tabsSx = {},
}) {
  const isControlled = valueProp !== undefined;

  const [internalValue, setInternalValue] = useState(() => defaultValue);

  const chosen = isControlled ? valueProp : internalValue;
  const tabsValue = chosen ?? items[0]?.value ?? false;

  const handleChange = useCallback(
    (event, newValue) => {
      if (!isControlled) setInternalValue(newValue);
      onChange?.(event, newValue);
    },
    [isControlled, onChange],
  );

  return (
    <Box
      className={["tabs-root", className].filter(Boolean).join(" ")}
      sx={{ width: "100%", ...sx }}
    >
      <MuiTabs
        value={tabsValue}
        onChange={handleChange}
        textColor={textColor}
        indicatorColor={indicatorColor}
        aria-label={ariaLabel}
        variant={variant}
        centered={centered}
        scrollButtons={scrollButtons}
        allowScrollButtonsMobile={allowScrollButtonsMobile}
        className={["tabs-nav", tabsClassName].filter(Boolean).join(" ")}
        sx={tabsSx}
      >
        {items.map(
          ({
            value: itemValue,
            label,
            disabled,
            icon,
            className: tabClassName,
            sx: tabSx,
            ...tabRest
          }) => (
            <Tab
              key={String(itemValue)}
              value={itemValue}
              label={label}
              disabled={disabled}
              icon={icon}
              className={tabClassName}
              sx={tabSx}
              {...tabRest}
            />
          ),
        )}
      </MuiTabs>
    </Box>
  );
}
