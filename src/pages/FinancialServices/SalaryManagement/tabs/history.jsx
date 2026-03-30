import { useMemo, useState } from "react";
import { Box } from "@mui/material";
import DataTable, { createChipStatusRenderCell } from "../../../../components/table";
import Button from "../../../../components/Form/Button";
import CustomListInput from "../../../../components/Form/Select";
import Typography from "../../../../components/Typography";
import Avatar from "../../../../components/Avatar";
import salaryManagementData from "../../../../data/salaryManagement.json";
import "../styles.scss";
import Card from "../../../../components/Card";

export default function History() {
  const history = salaryManagementData.history ?? {};

  const monthOptions = history.monthOptions ?? [];
  const yearOptions = history.yearOptions ?? [];

  const defaultMonth = monthOptions[0]?.value ?? "";
  const defaultYear = yearOptions[0]?.value ?? "";

  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const rows = history.table?.rows ?? [];
  const processButtonText = history.table?.processButtonText ?? "Process";


  const columns = useMemo(
    () => [
      {
        field: "employeeName",
        headerName: "Employee",
        minWidth: 220,
        flex: 1,
        editable: false,
        renderCell: (params) => (
          <Box className="salary-mgmt-history__employee-cell">
            <Avatar name={params.row.avatarText || params.value || ""} size="sm" />
            <Box className="salary-mgmt-history__employee-meta">
              <Typography size="md" weight="semibold" color="value">
                {params.row.employeeName}
              </Typography>
              <Typography size="sm" weight="regular" color="label">
                {params.row.employeeId}
              </Typography>
            </Box>
          </Box>
        ),
      },
      {
        field: "netSalary",
        headerName: "Net Salary",
        minWidth: 140,
        flex: 0.65,
        editable: false,
        renderCell: (params) => (
          <Typography size="md" weight="semibold" color="value">
            {params.value}
          </Typography>
        ),
      },
      {
        field: "status",
        headerName: "Status",
        minWidth: 140,
        sortable: false,
        editable: false,
        renderCell: createChipStatusRenderCell({
          mapValueToScheme: (_v, row) => row.statusScheme ?? "muted",
        }),
      },
      {
        field: "actions",
        headerName: "Actions",
        minWidth: 140,
        flex: 0.55,
        sortable: false,
        editable: false,
        renderCell: (params) => {
          if (params.row.processable) {
            return (
              <Button
                type="button"
                variant="contained"
                colorType="danger"
                size="sm"
              >
                {processButtonText}
              </Button>
            );
          }
          return null;
        },
      },
    ],
    [processButtonText],
  );

  const summary = history.summary ?? {};
  const selectedPeriod = history.selectedPeriod ?? {};

  return (
    <Box className="salary-mgmt-history">
      <Box className="salary-mgmt-history__top">
        <Box className="salary-mgmt-history__titles">
          <Typography as="h2" size="xl" weight="semibold" color="value">
            Salary Processing History
          </Typography>
        </Box>

        <Box className="salary-mgmt-history__filters">
          <Box sx={{ minWidth: 160 }}>
            <CustomListInput
              type="select"
              singleSelect
              value={selectedMonth}
              onChange={setSelectedMonth}
              options={monthOptions}
              placeholder="Select month"
            />
          </Box>
          <Box sx={{ minWidth: 160 }}>
            <CustomListInput
              type="select"
              singleSelect
              value={selectedYear}
              onChange={setSelectedYear}
              options={yearOptions}
              placeholder="Select year"
            />
          </Box>
        </Box>
      </Box>

      <Box className="salary-mgmt-history__body">
        <Box className="salary-mgmt-history__table-area">
          <DataTable
            rows={rows}
            columns={columns}
            height={360}
            pageSizeOptions={[5, 10, 25]}
            initialPaginationModel={{ page: 0, pageSize: 10 }}
          />

          {/* <Box className="salary-mgmt-history__table-footer">
            <Typography size="md" weight="regular" color="label">
              {toolbarText}
            </Typography>
            <Button
              type="button"
              variant="contained"
              colorType="danger"
              size="sm"
              onClick={handleProcessAll}
            >
              {processAllText}
            </Button>
          </Box> */}
        </Box>

        <Card layout="stat" variant="outlined" title={selectedPeriod.title} subtitle={selectedPeriod.subtitle} className="salary-mgmt-history__summary-card">
          <Box className="salary-mgmt-history__summary">
            <Box className="salary-mgmt-history__summary-row">
              <Typography size="md" weight="regular" color="label">
                Total Employees
              </Typography>
              <Typography size="md" weight="semibold" color="value">
                {summary.totalEmployees}
              </Typography>
            </Box>
            <Box className="salary-mgmt-history__summary-row">
              <Typography size="md" weight="regular" color="label">
                Processed
              </Typography>
              <Typography size="md" weight="semibold" color="value">
                {summary.processed}
              </Typography>
            </Box>
            <Box className="salary-mgmt-history__summary-row">
              <Typography size="md" weight="regular" color="label">
                Pending
              </Typography>
              <Typography size="md" weight="semibold" color="value">
                {summary.pending}
              </Typography>
            </Box>
            <Box className="salary-mgmt-history__summary-row salary-mgmt-history__summary-total">
              <Typography size="md" weight="regular" color="label">
                Total Amount
              </Typography>
              <Typography size="md" weight="semibold" color="value">
                {summary.totalAmount}
              </Typography>
            </Box>

            <Box className="salary-mgmt-history__summary-btn">
              <Button type="button" variant="outlined" colorType="primary" size="md">
                {summary.buttonText}
              </Button>
            </Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}

