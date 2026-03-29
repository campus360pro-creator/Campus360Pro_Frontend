import { useCallback, useState } from "react";
import { Box, IconButton } from "@mui/material";
import {
  Activity,
  CalendarClock,
  DollarSign,
  Receipt,
  TrendingUp,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import Card from "../../components/Card";
import ChipComponent from "../../components/Chips";
import CustomListInput from "../../components/Form/Select";
import Typography from "../../components/Typography";
import usePageTitle from "../../hooks/usePageTitle";
import dashboardData from "../../data/dashboard.json";

const ICON_MAP = {
  users: Users,
  receipt: Receipt,
  "trending-up": TrendingUp,
  "user-plus": UserPlus,
};

const ACTIVITY_ICON_MAP = {
  "dollar-sign": DollarSign,
  user: User,
  activity: Activity,
  "calendar-clock": CalendarClock,
};

const ACTIVITY_ICON_BG = {
  green: { bg: "#DCFCE7", color: "#15803D" },
  blue: { bg: "#E0F2FE", color: "#0369A1" },
  purple: { bg: "#EDE9FE", color: "#6D28D9" },
  orange: { bg: "#FFEDD5", color: "#C2410C" },
};

const FIN_STAT_VALUE_SX = {
  success: { color: "#16a34a" },
  warning: { color: "#ea580c" },
  error: { color: "#dc2626" },
};

function buildInitialSelectValues(cards) {
  const initial = {};
  cards.forEach((card) => {
    const v = card.actions?.select?.value;
    if (v != null) initial[card.id] = v;
  });
  return initial;
}

export default function Dashboard() {
  usePageTitle("Dashboard");

  const cards = dashboardData.summaryCards;
  const [selectValues, setSelectValues] = useState(() =>
    buildInitialSelectValues(cards),
  );
  const [financialTerm, setFinancialTerm] = useState(
    () => dashboardData.financialOverview?.select?.value ?? "all",
  );

  const handleSelectChange = useCallback((cardId, value) => {
    setSelectValues((prev) => ({ ...prev, [cardId]: value }));
  }, []);

  return (
    <Box className="dashboard-page" sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        {cards.map((card) => (
          <DashboardSummaryCard
            key={card.id}
            card={card}
            selectValue={selectValues[card.id]}
            onSelectChange={handleSelectChange}
          />
        ))}
      </Box>

      <Box
        sx={{
          mt: 3,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        <FinancialOverviewCard
          data={dashboardData.financialOverview}
          termValue={financialTerm}
          onTermChange={setFinancialTerm}
        />
        <RecentActivitiesCard data={dashboardData.recentActivities} />
      </Box>

      <Box
        sx={{
          mt: 3,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 2fr) minmax(0, 1fr)",
          },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        <UpcomingEventsCard data={dashboardData.upcomingEvents} />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            minHeight: 0,
          }}
        >
          <StatRowsCard data={dashboardData.attendanceOverview} />
          <StatRowsCard data={dashboardData.quickStats} />
        </Box>
      </Box>
    </Box>
  );
}

function DashboardSummaryCard({ card, selectValue, onSelectChange }) {
  const Icon = card.actions?.icon
    ? ICON_MAP[card.actions.icon] ?? null
    : null;
  const selectConfig = card.actions?.select;
  const hasActions = Boolean(selectConfig || Icon);

  const actions = hasActions ? (
    <>
      {selectConfig && (
        <Box sx={{ minWidth: 132, maxWidth: 188, flex: "0 1 auto" }}>
          <CustomListInput
            type="select"
            singleSelect
            value={selectValue ?? ""}
            onChange={(v) => onSelectChange(card.id, v)}
            options={selectConfig.options}
            className="card-metric-select"
          />
        </Box>
      )}
      {Icon && (
        <IconButton
          size="small"
          aria-label={card.actions.ariaLabel ?? card.title}
          sx={{
            border: "1px solid var(--border)",
            borderRadius: "10px",
            color: "var(--text-secondary)",
            flexShrink: 0,
          }}
        >
          <Icon size={18} strokeWidth={1.75} />
        </IconButton>
      )}
    </>
  ) : null;

  return (
    <Card
      layout="metric"
      variant="elevation"
      elevation={2}
      title={card.title}
      value={card.value}
      actions={actions}
      sx={{ height: "100%" }}
    >
      <Box sx={{ mt: 0.25 }}>
        <ChipComponent
          label={card.trend}
          variant="simple"
          colorScheme={card.trendChipScheme ?? "completed"}
          size="sm"
          rounded="md"
        />
      </Box>
    </Card>
  );
}

function FinancialOverviewCard({ data, termValue, onTermChange }) {
  if (!data) return null;

  const selectConfig = data.select;
  const actions = selectConfig ? (
    <Box sx={{ minWidth: 132, maxWidth: 200, flex: "0 1 auto" }}>
      <CustomListInput
        type="select"
        singleSelect
        value={termValue ?? selectConfig.value ?? ""}
        onChange={onTermChange}
        options={selectConfig.options}
        className="card-metric-select"
      />
    </Box>
  ) : null;

  return (
    <Card
      layout="metric"
      variant="elevation"
      elevation={2}
      title={data.title}
      actions={actions}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 2,
          textAlign: "center",
          mb: 2.5,
        }}
      >
        {data.stats.map((stat) => (
          <Box key={stat.label}>
            <Box
              sx={{
                fontSize: "1.5rem",
                fontWeight: 700,
                lineHeight: 1.2,
                mb: 0.5,
                ...(FIN_STAT_VALUE_SX[stat.tone] ?? { color: "var(--text)" }),
              }}
            >
              {stat.value}
            </Box>
            <Typography as="div" size="sm" weight="medium" color="label">
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ mb: 1.5 }}>
        <Typography as="div" size="lg" weight="semibold" color="value">
          {data.collectionsTitle}
        </Typography>
      </Box>

      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
        {data.recentCollections.map((row, i) => (
          <Box
            component="li"
            key={row.label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 1.25,
              borderBottom:
                i < data.recentCollections.length - 1
                  ? "1px solid var(--border)"
                  : "none",
            }}
          >
            <Typography as="span" size="md" weight="medium" color="label">
              {row.label}
            </Typography>
            <Typography as="span" size="md" weight="semibold" color="value">
              {row.amount}
            </Typography>
          </Box>
        ))}
      </Box>
    </Card>
  );
}

function RecentActivitiesCard({ data }) {
  if (!data) return null;

  const live = data.liveChip;
  const actions =
    live != null ? (
      <ChipComponent
        label={live.label ?? "Live"}
        variant="simple"
        colorScheme={live.colorScheme ?? "completed"}
        size="sm"
        rounded="md"
      />
    ) : null;

  return (
    <Card
      layout="metric"
      variant="elevation"
      elevation={2}
      title={data.title}
      actions={actions}
    >
      <Box
        sx={{
          maxHeight: { xs: 280, sm: 320 },
          overflowY: "auto",
          pr: 0.5,
          mr: -0.5,
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": { width: 6 },
          "&::-webkit-scrollbar-thumb": {
            background: "var(--border)",
            borderRadius: 3,
          },
        }}
      >
        {data.items.map((item) => {
          const Icon = ACTIVITY_ICON_MAP[item.icon] ?? DollarSign;
          const tone = ACTIVITY_ICON_BG[item.iconBg] ?? ACTIVITY_ICON_BG.blue;

          return (
            <Box
              key={`${item.title}-${item.time}`}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                py: 1.25,
                borderBottom: "1px solid var(--border)",
                "&:last-of-type": { borderBottom: "none" },
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "10px",
                  bgcolor: tone.bg,
                  color: tone.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={20} strokeWidth={2} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography as="div" size="md" weight="semibold" color="value">
                  {item.title}
                </Typography>
                <Typography as="div" size="sm" weight="regular" color="label">
                  {item.subtitle}
                </Typography>
              </Box>
              <Box
                sx={{
                  textAlign: "right",
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 0.25,
                }}
              >
                {item.amount != null && item.amount !== "" && (
                  <Typography
                    as="span"
                    size="sm"
                    weight="semibold"
                    color="approved"
                  >
                    {item.amount}
                  </Typography>
                )}
                <Typography as="span" size="sm" weight="regular" color="label">
                  {item.time}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Card>
  );
}

function UpcomingEventsCard({ data }) {
  if (!data?.items?.length) return null;

  return (
    <Card
      layout="metric"
      variant="elevation"
      elevation={2}
      title={data.title}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        "& .dash-card__content": {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflow: "hidden",
        },
      }}
    >
      <Box
        sx={{
          flex: "1 1 0",
          minHeight: 0,
          maxHeight: "100%",
          overflowY: "auto",
          overflowX: "hidden",
          pr: 0.5,
          mr: -0.5,
          scrollbarGutter: "stable",
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": { width: 8 },
          "&::-webkit-scrollbar-thumb": {
            background: "var(--border)",
            borderRadius: 4,
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: "var(--text-secondary)",
          },
        }}
      >
        {data.items.map((item, i) => (
          <Box
            key={`${item.title}-${i}`}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              py: 1.25,
              borderBottom:
                i < data.items.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography as="div" size="md" weight="semibold" color="value">
                {item.title}
              </Typography>
              <Typography as="div" size="sm" weight="regular" color="label">
                {item.meta}
              </Typography>
            </Box>
            <Box sx={{ flexShrink: 0 }}>
              <ChipComponent
                label={item.chip.label}
                variant="simple"
                colorScheme={item.chip.colorScheme ?? "muted"}
                size="sm"
                rounded="md"
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Card>
  );
}

function StatRowsCard({ data }) {
  if (!data?.rows?.length) return null;

  return (
    <Card layout="metric" variant="elevation" elevation={2} title={data.title}>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
        {data.rows.map((row, i) => (
          <Box
            component="li"
            key={row.label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
              py: 1.25,
              borderBottom:
                i < data.rows.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            <Typography as="span" size="md" weight="medium" color="label">
              {row.label}
            </Typography>
            <Typography as="span" size="md" weight="semibold" color="value">
              {row.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Card>
  );
}