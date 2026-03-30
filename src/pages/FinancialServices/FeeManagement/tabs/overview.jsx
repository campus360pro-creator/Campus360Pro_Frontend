import { Box } from "@mui/material";
import { Calendar, AlertTriangle } from "lucide-react";
import Card from "../../../../components/Card";
import ChipComponent from "../../../../components/Chips";
import Typography from "../../../../components/Typography";
import feeManagementData from "../../../../data/feeManagement.json";
import "../styles.scss";

function PaymentListRows({ entries }) {
  return (
    <Box className="fee-overview__list">
      {entries.map((row, i) => (
        <Box key={`${row.studentName}-${i}`} className="fee-overview__row">
          <Box className="fee-overview__left">
            <Typography as="div" size="lg" weight="semibold" color="value">
              {row.studentName}
            </Typography>
            <Typography as="div" size="sm" weight="regular" color="label">
              {row.subtitle}
            </Typography>
          </Box>
          <Box className="fee-overview__right">
            <Typography as="span" size="lg" weight="semibold" color="value">
              {row.amount}
            </Typography>
            <ChipComponent
              label={row.status}
              variant="simple"
              colorScheme={row.statusColorScheme}
              size="sm"
              rounded="lg"
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default function Overview() {
  const { recentPayments, overduePayments } = feeManagementData.overview;

  return (
    <Box className="fee-overview">
      <Box className="fee-overview__card">
        <Card layout="stat" variant="outlined" className="fee-overview__dash-card">
          <Box className="fee-overview__card-body">
            <Box className="fee-overview__card-head">
              <Calendar
                size={20}
                strokeWidth={1.75}
                className="fee-overview__head-icon fee-overview__head-icon--cal"
                aria-hidden
              />
              <Typography as="span" size="lg" weight="semibold" color="value">
                Recent Payments
              </Typography>
            </Box>
            <Box className="fee-overview__list-scroll">
              <PaymentListRows entries={recentPayments} />
            </Box>
          </Box>
        </Card>
      </Box>
      <Box className="fee-overview__card">
        <Card layout="stat" variant="outlined" className="fee-overview__dash-card">
          <Box className="fee-overview__card-body">
            <Box className="fee-overview__card-head">
              <AlertTriangle
                size={20}
                strokeWidth={1.75}
                className="fee-overview__head-icon fee-overview__head-icon--warn"
                aria-hidden
              />
              <Typography as="span" size="lg" weight="semibold" color="value">
                Overdue Payments
              </Typography>
            </Box>
            <Box className="fee-overview__list-scroll">
              <PaymentListRows entries={overduePayments} />
            </Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
