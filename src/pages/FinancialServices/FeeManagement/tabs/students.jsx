import { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import MuiLink from "@mui/material/Link";
import { Search } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import DataTable, { createChipStatusRenderCell } from "../../../../components/table";
import Button from "../../../../components/Form/Button";
import Input from "../../../../components/Form/Input";
import CustomListInput from "../../../../components/Form/Select";
import feeManagementData from "../../../../data/feeManagement.json";
import "../styles.scss";

const STATUS_TO_SCHEME = {
  Active: "completed",
  Pending: "yellow",
  Overdue: "danger",
};

function normalizeRowFromEdit(row) {
  const status = row.status ?? "";
  return {
    ...row,
    statusScheme: STATUS_TO_SCHEME[status] ?? "muted",
  };
}

export default function Students() {
  const { gradeOptions, sectionOptions, statusOptions, rows: seedRows } =
    feeManagementData.students;

  const [rows, setRows] = useState(() =>
    seedRows.map((r) => ({ ...r })),
  );

  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("");
  const [section, setSection] = useState("");
  const [status, setStatus] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    grade: "",
    section: "",
    status: "",
  });

  const handleSearch = useCallback(() => {
    setAppliedFilters({
      search: search.trim(),
      grade,
      section,
      status,
    });
  }, [search, grade, section, status]);

  const filteredRows = useMemo(() => {
    const q = appliedFilters.search.toLowerCase();
    return rows.filter((row) => {
      if (q) {
        const inId = String(row.studentId).toLowerCase().includes(q);
        const inName = String(row.name).toLowerCase().includes(q);
        if (!inId && !inName) return false;
      }
      if (appliedFilters.grade && row.grade !== appliedFilters.grade)
        return false;
      if (appliedFilters.section && row.section !== appliedFilters.section)
        return false;
      if (appliedFilters.status && row.status !== appliedFilters.status)
        return false;
      return true;
    });
  }, [rows, appliedFilters]);

  const handleProcessRowUpdate = useCallback((newRow, oldRow) => {
    const next = normalizeRowFromEdit(newRow);
    if (next.studentId !== oldRow.studentId) {
      const slug = String(next.studentId)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      next.studentLink = `/student-management/${slug || next.id}`;
    }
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
        field: "studentId",
        headerName: "Student ID",
        minWidth: 118,
        flex: 0.6,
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
        field: "name",
        headerName: "Name",
        minWidth: 140,
        flex: 1,
        editable: true,
      },
      {
        field: "grade",
        headerName: "Grade",
        width: 88,
        editable: true,
      },
      {
        field: "totalFee",
        headerName: "Total Fee",
        minWidth: 108,
        flex: 0.5,
        editable: true,
      },
      {
        field: "paid",
        headerName: "Paid",
        minWidth: 100,
        flex: 0.5,
        editable: true,
      },
      {
        field: "balance",
        headerName: "Balance",
        minWidth: 100,
        flex: 0.5,
        editable: true,
      },
      {
        field: "totalDiscount",
        headerName: "Total Discount",
        minWidth: 120,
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
        field: "lastPayment",
        headerName: "Last Payment",
        minWidth: 122,
        flex: 0.6,
        editable: true,
      },
    ],
    [],
  );

  return (
    <Box className="fee-mgmt-students">
      <Box className="fee-mgmt-students__toolbar">
        <Box className="fee-mgmt-students__field fee-mgmt-students__field--search">
          <Input
            placeholder="Search by name or ID..."
            value={search}
            onChange={setSearch}
            size="md"
            className="fee-mgmt-students__input"
          />
        </Box>
        <Box className="fee-mgmt-students__field fee-mgmt-students__field--select">
          <CustomListInput
            type="select"
            singleSelect
            value={grade}
            onChange={setGrade}
            options={gradeOptions}
            placeholder="All Grades"
            className="fee-mgmt-students__select"
          />
        </Box>
        <Box className="fee-mgmt-students__field fee-mgmt-students__field--select">
          <CustomListInput
            type="select"
            singleSelect
            value={section}
            onChange={setSection}
            options={sectionOptions}
            placeholder="All Sections"
            className="fee-mgmt-students__select"
          />
        </Box>
        <Box className="fee-mgmt-students__field fee-mgmt-students__field--select">
          <CustomListInput
            type="select"
            singleSelect
            value={status}
            onChange={setStatus}
            options={statusOptions}
            placeholder="All Status"
            className="fee-mgmt-students__select"
          />
        </Box>
        <Box className="fee-mgmt-students__field fee-mgmt-students__field--btn">
          <Button
            type="button"
            variant="contained"
            // colorType="danger"
            size="sm"
            className="fee-mgmt-students__search-btn"
            startIcon={<Search size={18} strokeWidth={2} />}
            onClick={handleSearch}
          >
            Search
          </Button>
        </Box>
      </Box>

      <DataTable
        className="fee-mgmt-students__table"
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
