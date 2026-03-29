import { Box, LinearProgress } from "@mui/material";
import Typography from "../Typography";
import "./styles.scss";

const SHAPE_RADIUS = {
  square: "4px",
  rounded: "8px",
  pill: "9999px",
};

const BAR_PRESETS = {
  primary: { bar: "var(--primary)", track: "var(--hover)" },
  success: { bar: "#16a34a", track: "#DCFCE7" },
  error: { bar: "#dc2626", track: "#FEE2E2" },
  warning: { bar: "#ca8a04", track: "#FEF9C3" },
};

function resolveRadius(shape, borderRadius) {
  if (borderRadius != null && borderRadius !== "") {
    return typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius;
  }
  return SHAPE_RADIUS[shape] ?? SHAPE_RADIUS.pill;
}

function mergeClass(...parts) {
  return parts.filter(Boolean).join(" ");
}

function buildTrackSx({
  height,
  radius,
  track,
  fill,
  sx,
}) {
  return {
    height,
    borderRadius: radius,
    backgroundColor: track,
    "& .MuiLinearProgress-bar": {
      borderRadius: radius,
      backgroundColor: fill,
    },
    ...sx,
  };
}

function ProgressTrack({
  value = 0,
  variant = "determinate",
  height = 8,
  shape = "pill",
  borderRadius,
  barColor,
  trackColor,
  colorPreset,
  className = "",
  sx = {},
  ...rest
}) {
  const preset = colorPreset ? BAR_PRESETS[colorPreset] : null;
  const fill = barColor ?? preset?.bar ?? "var(--primary)";
  const track = trackColor ?? preset?.track ?? "var(--hover)";
  const radius = resolveRadius(shape, borderRadius);

  const clamped =
    variant === "determinate"
      ? Math.min(100, Math.max(0, Number(value) || 0))
      : undefined;

  return (
    <LinearProgress
      variant={variant}
      value={clamped}
      className={mergeClass("progress-bar__track", className)}
      sx={buildTrackSx({ height, radius, track, fill, sx })}
      {...rest}
    />
  );
}

function SideRow({
  startLabel,
  endLabel,
  startLabelTypographyProps,
  endLabelTypographyProps,
  startLabelWidth = 40,
  valueColumnWidth = 72,
  barColor,
  children,
}) {
  const hasStart = startLabel != null && startLabel !== "";
  const hasEnd = endLabel != null && endLabel !== "";

  const endTypography = {
    size: "lg",
    weight: "semibold",
    className: "progress-bar__side-text",
    ...(barColor && !endLabelTypographyProps?.customColor
      ? { customColor: barColor }
      : {}),
    ...endLabelTypographyProps,
    className: mergeClass(
      "progress-bar__side-text",
      endLabelTypographyProps?.className,
    ),
  };

  return (
    <Box className="progress-bar__row">
      {hasStart && (
        <Box
          className="progress-bar__start-slot"
          sx={{ width: startLabelWidth, flexShrink: 0 }}
        >
          <Typography
            size="lg"
            weight="semibold"
            {...startLabelTypographyProps}
            className={mergeClass(
              "progress-bar__side-text",
              startLabelTypographyProps?.className,
            )}
          >
            {startLabel}
          </Typography>
        </Box>
      )}
      <Box className="progress-bar__track-wrap">{children}</Box>
      {hasEnd && (
        <Box
          className="progress-bar__end-slot"
          sx={{
            width: valueColumnWidth,
            flexShrink: 0,
            textAlign: "right",
          }}
        >
          <Typography {...endTypography}>{endLabel}</Typography>
        </Box>
      )}
    </Box>
  );
}

/**
 * Linear progress with Typography-driven labels.
 *
 * Header: `label` + `valueLabel` (aliases: `title`, `titleTrailing`).
 * Row: optional `startLabel` / `endLabel` beside the bar.
 * Grouped: `groupLabel` + `rows` — each row: `value`, optional `endLabel`, bar styling, `endLabelTypographyProps`.
 */
export default function ProgressBar({
  value = 0,
  variant = "determinate",
  height = 8,
  shape = "pill",
  borderRadius,
  barColor,
  trackColor,
  colorPreset,
  className = "",
  sx = {},
  label,
  valueLabel,
  title,
  titleTrailing,
  titleTrailingColor,
  labelTypographyProps,
  valueLabelTypographyProps,
  startLabel,
  endLabel,
  startLabelTypographyProps,
  endLabelTypographyProps,
  startLabelWidth = 40,
  valueColumnWidth = 72,
  groupLabel,
  rows,
  groupLabelTypographyProps,
  rowGap = 0.25,
  ...rest
}) {
  const headerLabel = label ?? title;
  const headerValueLabel = valueLabel ?? titleTrailing;

  const headerValueTypography = {
    size: "lg",
    weight: "semibold",
    ...(titleTrailingColor && !valueLabelTypographyProps?.customColor
      ? { customColor: titleTrailingColor }
      : {}),
    ...valueLabelTypographyProps,
    className: mergeClass(
      "progress-bar__header-value",
      valueLabelTypographyProps?.className,
    ),
  };

  const hasHeader =
    (headerLabel != null && headerLabel !== "") ||
    (headerValueLabel != null && headerValueLabel !== "");

  const hasRowSides =
    (startLabel != null && startLabel !== "") ||
    (endLabel != null && endLabel !== "");

  const isGroup = Array.isArray(rows) && rows.length > 0;

  const presetMain = colorPreset ? BAR_PRESETS[colorPreset] : null;
  const resolvedBarColor =
    barColor ?? presetMain?.bar ?? "var(--primary)";

  if (isGroup) {
    return (
      <Box
        className={mergeClass("progress-bar", "progress-bar--group", className)}
      >
        {groupLabel != null && groupLabel !== "" && (
          <Box
            className="progress-bar__group-label-slot"
            sx={{ width: startLabelWidth, flexShrink: 0 }}
          >
            <Typography
              size="lg"
              weight="semibold"
              {...groupLabelTypographyProps}
              className={mergeClass(
                "progress-bar__side-text",
                groupLabelTypographyProps?.className,
              )}
            >
              {groupLabel}
            </Typography>
          </Box>
        )}
        <Box
          className="progress-bar__group-rows"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: rowGap,
            minWidth: 0,
          }}
        >
          {rows.map((row, i) => {
            const {
              value: rowValue,
              variant: rowVariant,
              height: rowHeight,
              shape: rowShape,
              borderRadius: rowBorderRadius,
              barColor: rowBar,
              trackColor: rowTrack,
              colorPreset: rowPreset,
              endLabel: rowEndLabel,
              endLabelTypographyProps: rowEndTypo,
              className: rowClass,
              sx: rowSx,
            } = row;

            const rowPresetColors = rowPreset ? BAR_PRESETS[rowPreset] : null;
            const rowResolvedBar =
              rowBar ??
              rowPresetColors?.bar ??
              barColor ??
              presetMain?.bar ??
              "var(--primary)";

            return (
              <SideRow
                key={i}
                endLabel={rowEndLabel}
                endLabelTypographyProps={rowEndTypo}
                valueColumnWidth={valueColumnWidth}
                barColor={rowResolvedBar}
              >
                <ProgressTrack
                  value={rowValue}
                  variant={rowVariant ?? variant}
                  height={rowHeight ?? height}
                  shape={rowShape ?? shape}
                  borderRadius={rowBorderRadius ?? borderRadius}
                  barColor={rowBar}
                  trackColor={rowTrack}
                  colorPreset={rowPreset ?? colorPreset}
                  className={rowClass}
                  sx={rowSx}
                />
              </SideRow>
            );
          })}
        </Box>
      </Box>
    );
  }

  const bar = (
    <ProgressTrack
      value={value}
      variant={variant}
      height={height}
      shape={shape}
      borderRadius={borderRadius}
      barColor={barColor}
      trackColor={trackColor}
      colorPreset={colorPreset}
      className={className}
      sx={sx}
      {...rest}
    />
  );

  const barBlock = hasRowSides ? (
    <SideRow
      startLabel={startLabel}
      endLabel={endLabel}
      startLabelTypographyProps={startLabelTypographyProps}
      endLabelTypographyProps={endLabelTypographyProps}
      startLabelWidth={startLabelWidth}
      valueColumnWidth={valueColumnWidth}
      barColor={resolvedBarColor}
    >
      {bar}
    </SideRow>
  ) : (
    bar
  );

  if (hasHeader) {
    return (
      <Box className="progress-bar progress-bar--with-header">
        <Box
          className="progress-bar__header"
          sx={{
            justifyContent:
              headerLabel != null && headerLabel !== ""
                ? "space-between"
                : "flex-end",
          }}
        >
          {headerLabel != null && headerLabel !== "" && (
            <Typography
              size="lg"
              weight="medium"
              color="value"
              {...labelTypographyProps}
              className={mergeClass(
                "progress-bar__header-label",
                labelTypographyProps?.className,
              )}
            >
              {headerLabel}
            </Typography>
          )}
          {headerValueLabel != null && headerValueLabel !== "" && (
            <Typography {...headerValueTypography}>
              {headerValueLabel}
            </Typography>
          )}
        </Box>
        {hasRowSides ? (
          <Box className="progress-bar__body">{barBlock}</Box>
        ) : (
          bar
        )}
      </Box>
    );
  }

  return (
    <Box className="progress-bar">
      {hasRowSides ? barBlock : bar}
    </Box>
  );
}

export { SHAPE_RADIUS, BAR_PRESETS };
