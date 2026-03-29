import { Box, Card as MuiCard, CardContent } from "@mui/material";
import Typography from "../Typography";
import ChipComponent from "../Chips";
import "./styles.scss";

/**
 * @typedef {Object} CardChipItem
 * @property {string} label
 * @property {string} [colorScheme]
 * @property {string} [size]
 * @property {string} [rounded]
 * @property {string} [variant]
 */

/**
 * layout:
 * - stat: title, value, optional subtitle (stacked)
 * - metric: header (title + actions), value, subtitle
 * - list: leading, title, chips[], trailing (horizontal)
 */
export default function Card({
  layout = "stat",
  title,
  value,
  subtitle,
  subtitleProps,
  actions,
  leading,
  chips,
  trailing,
  children,
  variant = "outlined",
  elevation = 0,
  className = "",
  sx = {},
  ...rest
}) {
  const content = (
    <>
      {layout === "list" ? (
        <Box className="dash-card__row">
          {leading != null && (
            <Box className="dash-card__leading">{leading}</Box>
          )}
          <Box className="dash-card__main">
            {title != null && (
              <Typography
                as="div"
                size="lg"
                weight="semibold"
                color="value"
                className="dash-card__title"
              >
                {title}
              </Typography>
            )}
            {chips?.length > 0 && (
              <Box className="dash-card__chips">
                {chips.map((chip, i) => (
                  <ChipComponent
                    key={chip.key ?? `${chip.label}-${i}`}
                    label={chip.label}
                    variant={chip.variant ?? "simple"}
                    colorScheme={chip.colorScheme ?? "muted"}
                    size={chip.size ?? "sm"}
                    rounded={chip.rounded ?? "lg"}
                  />
                ))}
              </Box>
            )}
            {children}
          </Box>
          {trailing != null && (
            <Box className="dash-card__trailing">{trailing}</Box>
          )}
        </Box>
      ) : layout === "metric" ? (
        <>
          <Box className="dash-card__header">
            {title != null && (
              <Typography
                as="div"
                size="lg"
                weight="medium"
                color="value"
                className="dash-card__title"
              >
                {title}
              </Typography>
            )}
            {actions != null && (
              <Box className="dash-card__actions">{actions}</Box>
            )}
          </Box>
          {value != null && (
            <Typography
              as="div"
              size="xl"
              weight="bold"
              color="value"
              className="dash-card__metric"
            >
              {value}
            </Typography>
          )}
          {subtitle != null && (
            <Typography
              as="div"
              size="sm"
              weight="regular"
              color="approved"
              className="dash-card__subtitle"
              {...(subtitleProps ?? {})}
            >
              {subtitle}
            </Typography>
          )}
          {children}
        </>
      ) : (
        <>
          {title != null && (
            <Typography
              as="div"
              size="md"
              weight="medium"
              color="label"
              className="dash-card__title"
            >
              {title}
            </Typography>
          )}
          {value != null && (
            <Typography
              as="div"
              size="xl"
              weight="bold"
              color="value"
              className="dash-card__stat-value"
            >
              {value}
            </Typography>
          )}
          {subtitle != null && (
            <Typography
              as="div"
              size="sm"
              weight="regular"
              color="label"
              className="dash-card__subtitle"
              {...(subtitleProps ?? {})}
            >
              {subtitle}
            </Typography>
          )}
          {children}
        </>
      )}
    </>
  );

  const cardSx = [
    (theme) => ({
      bgcolor: theme.palette.background.paper,
      color: theme.palette.text.primary,
      ...(variant === "outlined"
        ? { borderColor: theme.palette.divider }
        : {}),
    }),
    sx,
  ];

  return (
    <MuiCard
      variant={variant}
      elevation={variant === "outlined" ? 0 : elevation}
      className={["dash-card", className].filter(Boolean).join(" ")}
      sx={cardSx}
      {...rest}
    >
      <CardContent className="dash-card__content">{content}</CardContent>
    </MuiCard>
  );
}
