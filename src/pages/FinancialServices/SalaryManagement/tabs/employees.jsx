import { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import DataTable, { createChipStatusRenderCell } from "../../../../components/table";
import salaryManagementData from "../../../../data/salaryManagement.json";
import Typography from "../../../../components/Typography";
import "../styles.scss";

const EMPLOYEE_STATUS_TO_SCHEME = {
  Active: "completed",
  "On Leave": "yellow",
  Inactive: "danger",
  "Probation review": "muted",
};

function normalizeEmployeeRowFromEdit(row) {
  const status = row.status ?? "";
  return {
    ...row,
    statusScheme:
      EMPLOYEE_STATUS_TO_SCHEME[status] ?? row.statusScheme ?? "muted",
  };
}

export default function Employees() {
  const { rows: seedRows } = salaryManagementData.employees;

  const [rows, setRows] = useState(() => seedRows.map((r) => ({ ...r })));

  const handleProcessRowUpdate = useCallback((newRow, oldRow) => {
    const next = normalizeEmployeeRowFromEdit(newRow);
    setRows((prev) =>
      prev.map((r) => (r.id === oldRow.id ? { ...next } : r)),
    );
    return next;
  }, []);

  const handleRowDelete = useCallback((row) => {
    setRows((prev) => prev.filter((r) => r.id !== row.id));
  }, []);

  const columns = useMemo(
    () => [
      {
        field: "employee",
        headerName: "Employee",
        minWidth: 160,
        flex: 1,
        editable: false,
        renderCell: (params) => (
          <Typography
            to={params.row.employeeLink || "#"}
            underline="hover"
            customColor="var(--primary)"
            weight="medium"
            size="md"
          >
            {params.value}
          </Typography>
        ),
      },
      {
        field: "designation",
        headerName: "Designation",
        minWidth: 148,
        flex: 0.85,
        editable: true,
      },
      {
        field: "basicSalary",
        headerName: "Basic Salary",
        minWidth: 118,
        flex: 0.55,
        editable: true,
      },
      {
        field: "allowances",
        headerName: "Allowances",
        minWidth: 118,
        flex: 0.55,
        editable: true,
      },
      {
        field: "deductions",
        headerName: "Deductions",
        minWidth: 118,
        flex: 0.55,
        editable: true,
      },
      {
        field: "netSalary",
        headerName: "Net Salary",
        minWidth: 118,
        flex: 0.55,
        editable: true,
      },
      {
        field: "status",
        headerName: "Status",
        minWidth: 130,
        sortable: false,
        editable: true,
        renderCell: createChipStatusRenderCell({
          mapValueToScheme: (_v, row) => row.statusScheme ?? "muted",
        }),
      },
    ],
    [],
  );

  return (
    <Box className="salary-mgmt-employees">
      <DataTable
        className="salary-mgmt-employees__table"
        rows={rows}
        columns={columns}
        height={480}
        pageSizeOptions={[5, 10, 25]}
        initialPaginationModel={{ page: 0, pageSize: 10 }}
        checkboxSelection
        showActionsColumn
        onProcessRowUpdate={handleProcessRowUpdate}
        onRowDelete={handleRowDelete}
      />
    </Box>
  );
}
