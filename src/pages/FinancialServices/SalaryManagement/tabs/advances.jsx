import { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import { Plus } from "lucide-react";
import DataTable, { createChipStatusRenderCell } from "../../../../components/table";
import Button from "../../../../components/Form/Button";
import CustomListInput from "../../../../components/Form/Select";
import Input from "../../../../components/Form/Input";
import TextArea from "../../../../components/Form/TextArea";
import Popup from "../../../../components/Popup";
import Typography from "../../../../components/Typography";
import salaryManagementData from "../../../../data/salaryManagement.json";
import { validateForm } from "../../../../helpers/validation";
import "../styles.scss";

const ADVANCE_STATUS_TO_SCHEME = {
  Pending: "yellow",
  Approved: "completed",
  Rejected: "danger",
};

const REQUEST_ADVANCE_FORM_RULES = [
  { key: "employeeId", label: "Employee", required: true },
  {
    key: "amount",
    label: "Amount",
    required: true,
    validate: (v) => {
      const n = Number(String(v ?? "").replace(/[₹,\s]/g, ""));
      if (Number.isNaN(n)) return "Amount must be a valid number";
      if (n <= 0) return "Amount must be greater than 0";
      return null;
    },
  },
  { key: "reason", label: "Reason", required: true },
];

function formatRequestDateLabel(d) {
  return d.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatInrAmount(num) {
  return `₹${Number(num).toLocaleString("en-IN")}`;
}

function normalizeAdvanceRowFromEdit(row) {
  const status = row.status ?? "";
  return {
    ...row,
    statusScheme:
      ADVANCE_STATUS_TO_SCHEME[status] ?? row.statusScheme ?? "muted",
  };
}

function nextRowId(list) {
  return list.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0) + 1;
}

export default function Advances() {
  const seedRows = salaryManagementData.advances?.rows ?? [];
  const employeeRows = salaryManagementData.employees?.rows ?? [];

  const [rows, setRows] = useState(() => seedRows.map((r) => ({ ...r })));

  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [advanceEmployeeId, setAdvanceEmployeeId] = useState("");
  const [advanceAmount, setAdvanceAmount] = useState("");
  const [advanceReason, setAdvanceReason] = useState("");
  const [requestAdvanceErrors, setRequestAdvanceErrors] = useState({});

  const employeeOptions = useMemo(() => {
    const opts = [{ label: "Select employee", value: "" }];
    for (const e of employeeRows) {
      opts.push({
        label: e.employee,
        value: String(e.id),
      });
    }
    return opts;
  }, [employeeRows]);

  const employeeIdToName = useMemo(() => {
    const m = new Map();
    for (const e of employeeRows) {
      m.set(String(e.id), e.employee);
    }
    return m;
  }, [employeeRows]);

  const clearRequestAdvanceFieldError = useCallback((fieldKey) => {
    setRequestAdvanceErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  }, []);

  const openRequestAdvance = useCallback(() => {
    setAdvanceEmployeeId("");
    setAdvanceAmount("");
    setAdvanceReason("");
    setRequestAdvanceErrors({});
    setIsRequestOpen(true);
  }, []);

  const closeRequestAdvance = useCallback(() => {
    setRequestAdvanceErrors({});
    setIsRequestOpen(false);
  }, []);

  const handleRequestAdvanceSubmit = useCallback(() => {
    const values = {
      employeeId: advanceEmployeeId,
      amount: advanceAmount,
      reason: advanceReason,
    };
    const { ok, errors } = validateForm(values, REQUEST_ADVANCE_FORM_RULES);
    if (!ok) {
      setRequestAdvanceErrors(errors);
      return;
    }
    const name = employeeIdToName.get(String(advanceEmployeeId)) ?? "—";
    const rawAmount = Number(String(advanceAmount).replace(/[₹,\s]/g, ""));
    setRows((prev) => {
      const newRow = {
        id: nextRowId(prev),
        employee: name,
        amount: formatInrAmount(rawAmount),
        requestDate: formatRequestDateLabel(new Date()),
        approvedDate: "—",
        reason: String(advanceReason).trim(),
        status: "Pending",
        statusScheme: "yellow",
      };
      return [...prev, newRow];
    });
    setRequestAdvanceErrors({});
    setIsRequestOpen(false);
    setAdvanceEmployeeId("");
    setAdvanceAmount("");
    setAdvanceReason("");
  }, [advanceEmployeeId, advanceAmount, advanceReason, employeeIdToName]);

  const handleProcessRowUpdate = useCallback((newRow, oldRow) => {
    const next = normalizeAdvanceRowFromEdit(newRow);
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
        minWidth: 148,
        flex: 1,
        editable: true,
      },
      {
        field: "amount",
        headerName: "Amount",
        minWidth: 100,
        flex: 0.55,
        editable: true,
      },
      {
        field: "requestDate",
        headerName: "Request Date",
        minWidth: 120,
        flex: 0.55,
        editable: true,
      },
      {
        field: "approvedDate",
        headerName: "Approved Date",
        minWidth: 120,
        flex: 0.55,
        editable: true,
      },
      {
        field: "reason",
        headerName: "Reason",
        minWidth: 160,
        flex: 1,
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
    ],
    [],
  );

  return (
    <Box className="salary-mgmt-advances">
      <Box className="salary-mgmt-advances__header">
        <Box className="salary-mgmt-advances__titles">
          <Typography as="h2" size="2xl" weight="semibold" color="value">
            Advance Salary Requests 
          </Typography>
        </Box>
        <Button
          type="button"
          variant="contained"
          colorType="primary"
          size="md"
          className="salary-mgmt-advances__cta"
          startIcon={<Plus size={18} strokeWidth={2.5} />}
          onClick={openRequestAdvance}
        >
          Request Advance
        </Button>
      </Box>

      <DataTable
        className="salary-mgmt-advances__table"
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

      <Popup
        open={isRequestOpen}
        onClose={closeRequestAdvance}
        title="Request Advance"
        width="520px"
        actions={
          <Box className="salary-mgmt-request-advance__footer">
            <Button
              type="button"
              variant="outlined"
              colorType="secondary"
              size="md"
              onClick={closeRequestAdvance}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="contained"
              colorType="primary"
              size="md"
              onClick={handleRequestAdvanceSubmit}
            >
              Request Advance
            </Button>
          </Box>
        }
      >
        <Box className="salary-mgmt-request-advance">
          <Box className="salary-mgmt-request-advance__stack">
            <Box className="salary-mgmt-request-advance__field">
              <CustomListInput
                label="Employee"
                type="select"
                singleSelect
                value={advanceEmployeeId}
                onChange={(v) => {
                  clearRequestAdvanceFieldError("employeeId");
                  setAdvanceEmployeeId(v);
                }}
                options={employeeOptions}
                placeholder="Select employee"
                error={requestAdvanceErrors.employeeId}
              />
            </Box>
            <Box className="salary-mgmt-request-advance__field">
              <Input
                label="Amount"
                type="number"
                value={advanceAmount}
                onChange={(v) => {
                  clearRequestAdvanceFieldError("amount");
                  setAdvanceAmount(v);
                }}
                placeholder="15000"
                error={requestAdvanceErrors.amount}
              />
            </Box>
            <Box className="salary-mgmt-request-advance__field">
              <TextArea
                label="Reason"
                placeholder="Reason for advance request..."
                value={advanceReason}
                onChange={(v) => {
                  clearRequestAdvanceFieldError("reason");
                  setAdvanceReason(v);
                }}
                height={120}
                error={requestAdvanceErrors.reason}
              />
            </Box>
          </Box>
        </Box>
      </Popup>
    </Box>
  );
}
