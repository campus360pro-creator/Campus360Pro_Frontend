import { useMemo } from "react";
import { Box } from "@mui/material";
import { CreditCard, FileText, LineChart, Wallet } from "lucide-react";
import Card from "../../../../components/Card";
import Button from "../../../../components/Form/Button";
import Typography from "../../../../components/Typography";
import salaryManagementData from "../../../../data/salaryManagement.json";
import "../styles.scss";

const REPORT_CARD_ICONS = {
  monthlyPayroll: FileText,
  taxSummary: Wallet,
  advancePayments: CreditCard,
};

function ReportCardTitle({ id, text }) {
  const Icon = REPORT_CARD_ICONS[id] ?? FileText;
  return (
    <Box className="salary-mgmt-reports__title-row">
      <Icon
        className="salary-mgmt-reports__card-icon"
        size={22}
        strokeWidth={2}
        aria-hidden
      />
      <Typography as="span" size="md" weight="semibold" color="value">
        {text}
      </Typography>
    </Box>
  );
}

export default function Reports() {
  const { cards, analytics } = useMemo(
    () => salaryManagementData.reports ?? { cards: [], analytics: {} },
    [],
  );

  return (
    <Box className="salary-mgmt-reports">
      <Box className="salary-mgmt-reports__cards">
        {cards.map((c) => (
          <Card
            key={c.id}
            layout="stat"
            variant="outlined"
            title={<ReportCardTitle id={c.id} text={c.title} />}
            subtitle={c.subtitle}
            className="salary-mgmt-reports__report-card"
          >
            <Box className="salary-mgmt-reports__report-card-inner">
              <Button
                type="button"
                variant="outlined"
                colorType="primary"
                size="sm"
              >
                {c.buttonText}
              </Button>
            </Box>
          </Card>
        ))}
      </Box>

      <Card
        layout="stat"
        variant="outlined"
        title={
          <Box className="salary-mgmt-reports__title-row">
            <LineChart
              className="salary-mgmt-reports__card-icon"
              size={22}
              strokeWidth={2}
              aria-hidden
            />
            <Typography as="span" size="md" weight="semibold" color="value">
              {analytics.title}
            </Typography>
          </Box>
        }
        subtitle={analytics.subtitle}
        className="salary-mgmt-reports__analytics-card"
      >
        <Box className="salary-mgmt-reports__analytics-placeholder">
          <LineChart
            className="salary-mgmt-reports__analytics-placeholder-icon"
            size={40}
            strokeWidth={1.75}
            aria-hidden
          />
          <Typography size="md" weight="regular" color="label">
            {analytics.placeholderText}
          </Typography>
        </Box>
      </Card>
    </Box>
  );
}
