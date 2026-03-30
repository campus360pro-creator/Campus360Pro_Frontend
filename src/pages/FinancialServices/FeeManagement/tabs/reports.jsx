import { Box } from "@mui/material";
import Card from "../../../../components/Card";
import ProgressBar from "../../../../components/progressBar";
import Typography from "../../../../components/Typography";
import feeManagementData from "../../../../data/feeManagement.json";
import "../styles.scss";

export default function Reports() {
  const { revenueAnalytics, collectionEfficiency } = feeManagementData.reports;

  return (
    <Box className="fee-mgmt-reports">
      <Box className="fee-mgmt-reports__card">
        <Card layout="stat" variant="outlined" className="fee-mgmt-reports__dash-card">
          <Typography
            as="div"
            size="lg"
            weight="semibold"
            color="value"
            className="fee-mgmt-reports__card-title"
          >
            Revenue Analytics
          </Typography>
          <Box className="fee-mgmt-reports__metric-list">
            {revenueAnalytics.map((row) => (
              <Box
                key={row.label}
                className="fee-mgmt-reports__metric-row"
              >
                <Typography as="span" size="md" weight="regular" color="label">
                  {row.label}
                </Typography>
                <Typography
                  as="span"
                  size="md"
                  weight="semibold"
                  color={row.emphasis === "positive" ? "approved" : "value"}
                >
                  {row.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Card>
      </Box>

      <Box className="fee-mgmt-reports__card">
        <Card layout="stat" variant="outlined" className="fee-mgmt-reports__dash-card">
          <Typography
            as="div"
            size="lg"
            weight="semibold"
            color="value"
            className="fee-mgmt-reports__card-title"
          >
            Collection Efficiency
          </Typography>
          <Box className="fee-mgmt-reports__progress-list">
            {collectionEfficiency.map((item) => (
              <Box
                key={item.label}
                className="fee-mgmt-reports__progress-item"
              >
                <ProgressBar
                  label={item.label}
                  valueLabel={`${item.percentage}%`}
                  value={item.percentage}
                  height={10}
                  shape="rounded"
                  borderRadius={8}
                  barColor={item.barColor}
                  trackColor={item.trackColor}
                  labelTypographyProps={{ size: "md", weight: "medium" }}
                  valueLabelTypographyProps={{ size: "md", weight: "semibold" }}
                />
              </Box>
            ))}
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
