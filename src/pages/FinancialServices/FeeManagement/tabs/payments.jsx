import { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import MuiLink from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";
import DataTable, { createChipStatusRenderCell } from "../../../../components/table";
import feeManagementData from "../../../../data/feeManagement.json";
import "../styles.scss";

const PAYMENT_STATUS_TO_SCHEME = {
  Paid: "completed",
  Pending: "yellow",
  Failed: "danger",
};

function normalizePaymentRowFromEdit(row) {
  const status = row.status ?? "";
  return {
    ...row,
    statusScheme: PAYMENT_STATUS_TO_SCHEME[status] ?? "muted",
  };
}

export default function Payments() {
  const { feeTypeOptions, statusOptions, rows: seedRows } =
    feeManagementData.payments;

  const [rows, setRows] = useState(() => seedRows.map((r) => ({ ...r })));

  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    feeType: "",
    status: "",
  });


  const filteredRows = useMemo(() => {
    const q = appliedFilters.search.toLowerCase();
    return rows.filter((row) => {
      if (q) {
        const inStudent = String(row.student).toLowerCase().includes(q);
        const inTxn = String(row.transactionId).toLowerCase().includes(q);
        if (!inStudent && !inTxn) return false;
      }
      if (appliedFilters.feeType && row.feeType !== appliedFilters.feeType)
        return false;
      if (appliedFilters.status && row.status !== appliedFilters.status)
        return false;
      return true;
    });
  }, [rows, appliedFilters]);

  const handleProcessRowUpdate = useCallback((newRow, oldRow) => {
    const next = normalizePaymentRowFromEdit(newRow);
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
        field: "student",
        headerName: "Student",
        minWidth: 148,
        flex: 1,
        editable: false,
        renderCell: (params) => (
          <MuiLink
            component={RouterLink}
            to={params.row.studentLink || "#"}
            underline="hover"
            sx={{
              color: "var(--primary)",
              fontWeight: 500,
              fontSize: "0.8125rem",
            }}
          >
            {params.value}
          </MuiLink>
        ),
      },
      {
        field: "feeType",
        headerName: "Fee Type",
        minWidth: 118,
        flex: 0.65,
        editable: true,
      },
      {
        field: "amount",
        headerName: "Amount",
        minWidth: 100,
        flex: 0.5,
        editable: true,
      },
      {
        field: "date",
        headerName: "Date",
        minWidth: 122,
        flex: 0.55,
        editable: true,
      },
      {
        field: "status",
        headerName: "Status",
        minWidth: 118,
        sortable: false,
        editable: true,
        renderCell: createChipStatusRenderCell({
          mapValueToScheme: (_v, row) => row.statusScheme ?? "muted",
        }),
      },
      {
        field: "transactionId",
        headerName: "Transaction ID",
        minWidth: 132,
        flex: 0.65,
        editable: true,
      },
    ],
    [],
  );

  return (
    <Box className="fee-mgmt-payments">
      <DataTable
        className="fee-mgmt-payments__table"
        rows={filteredRows}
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
