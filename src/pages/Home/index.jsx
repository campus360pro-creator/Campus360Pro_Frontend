import React, { useCallback, useMemo, useState } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import Input from "../../components/Form/Input";
import CalenderInput from "../../components/Form/Calender";
import CustomListInput from "../../components/Form/Select";
import TextArea from "../../components/Form/TextArea";
import DraggablePopup from "../../components/Popup";
import Button from "../../components/Form/Button";
import { ArrowRight, BookOpen, Receipt } from "lucide-react";
import ChipComponent from "../../components/Chips";
import AvatarComponent from "../../components/Avatar";
import ProgressBar from "../../components/progressBar";
import Tabs from "../../components/tabs";
import Card from "../../components/Card";
import DataTable, {
  createChipStatusRenderCell,
  createLinkRenderCell,
} from "../../components/table";

export default function Home() {
  const [date, setDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [amount, setAmount] = useState("");
  const [skills, setSkills] = useState([]);
  const [open, setOpen] = useState(false);

  const handleAddSkill = (item) => {
    if (!skills.includes(item)) {
      setSkills([...skills, item]);
    }
  };

  const handleRemoveSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setSkills(updated);
  };

  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const options = [
    { label: "Select Class", value: "" },
    { label: "Class 1", value: "class1" },
    { label: "Class 2", value: "class2" },
    { label: "Class 3", value: "class3" },
  ];
  const [tab, setTab] = useState("students");
  const [feeTerm, setFeeTerm] = useState("all");

  const tabItems = [
    { label: "Students", value: "students" },
    { label: "Fees", value: "fees" },
    { label: "Reports", value: "reports" },
  ];

  const demoGridColumns = useMemo(
    () => [
      { field: "id", headerName: "ID", width: 70 },
      {
        field: "profile",
        headerName: "Profile",
        sortable: false,
        width: 88,
        renderCell: createLinkRenderCell({
          getHref: (row) => `#student-${row.id}`,
          getLabel: () => "View",
        }),
      },
      {
        field: "status",
        headerName: "Status",
        sortable: false,
        width: 118,
        renderCell: createChipStatusRenderCell({
          mapValueToScheme: (v) => {
            if (v === "Active") return "completed";
            if (v === "Away") return "yellow";
            if (v === "Inactive") return "danger";
            return "muted";
          },
        }),
      },
      { field: "firstName", headerName: "First name", width: 130 },
      { field: "lastName", headerName: "Last name", width: 130 },
      {
        field: "age",
        headerName: "Age",
        type: "number",
        width: 90,
      },
      {
        field: "fullName",
        headerName: "Full name",
        description: "This column has a value getter and is not sortable.",
        sortable: false,
        width: 160,
        valueGetter: (value, row) =>
          `${row.firstName || ""} ${row.lastName || ""}`.trim(),
      },
    ],
    [],
  );

  const demoGridRows = [
    { id: 1, lastName: "Snow", firstName: "Jon", age: 35, status: "Active" },
    {
      id: 2,
      lastName: "Lannister",
      firstName: "Cersei",
      age: 42,
      status: "Away",
    },
    {
      id: 3,
      lastName: "Lannister",
      firstName: "Jaime",
      age: 45,
      status: "Active",
    },
    { id: 4, lastName: "Stark", firstName: "Arya", age: 16, status: "Active" },
    {
      id: 5,
      lastName: "Targaryen",
      firstName: "Daenerys",
      age: null,
      status: "Inactive",
    },
    {
      id: 6,
      lastName: "Melisandre",
      firstName: null,
      age: 150,
      status: "Away",
    },
    {
      id: 7,
      lastName: "Clifford",
      firstName: "Ferrara",
      age: 44,
      status: "Active",
    },
    {
      id: 8,
      lastName: "Frances",
      firstName: "Rossini",
      age: 36,
      status: "Active",
    },
    { id: 9, lastName: "Roxie", firstName: "Harvey", age: 65, status: "Away" },
  ];

  const [editableGridRows, setEditableGridRows] = useState(() =>
    demoGridRows.map((r) => ({ ...r })),
  );

  const editableGridColumns = useMemo(
    () => [
      { field: "id", headerName: "ID", width: 70, editable: false },
      {
        field: "firstName",
        headerName: "First name",
        width: 130,
        editable: true,
      },
      {
        field: "lastName",
        headerName: "Last name",
        width: 130,
        editable: true,
      },
      {
        field: "age",
        headerName: "Age",
        type: "number",
        width: 90,
        editable: true,
      },
      {
        field: "status",
        headerName: "Status",
        width: 120,
        editable: true,
        type: "singleSelect",
        valueOptions: ["Active", "Away", "Inactive"],
      },
      {
        field: "fullName",
        headerName: "Full name",
        sortable: false,
        width: 160,
        editable: false,
        valueGetter: (value, row) =>
          `${row.firstName || ""} ${row.lastName || ""}`.trim(),
      },
    ],
    [],
  );

  const handleProcessRowUpdate = useCallback((newRow) => {
    setEditableGridRows((prev) =>
      prev.map((r) => (r.id === newRow.id ? newRow : r)),
    );
    return newRow;
  }, []);

  const handleRowDelete = useCallback((row) => {
    setEditableGridRows((prev) => prev.filter((r) => r.id !== row.id));
  }, []);

  return (
    <div>
      Compenents
      <Input label="Name" placeholder="Enter name" isRequired />
      <Input label="Password" placeholder="Enter password" type="password" />
      <Input
        label="Amount"
        placeholder="Enter amount"
        type="text"
        regex={/^\d*\.?\d*$/} // only numbers
        value={amount}
        onChange={setAmount}
      />
      <CalenderInput
        label="Select Date"
        mode="single"
        value={date}
        onChange={setDate}
        isRequired
      />
      <CalenderInput
        label="Select Date Range"
        mode="range"
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        isRequired
      />
      <CustomListInput
        label="Skills"
        type="text"
        listItems={skills}
        onAddItem={handleAddSkill}
        onRemoveItem={handleRemoveSkill}
        placeholder="Enter skill"
        isRequired
      />
      <CustomListInput
        label="Role"
        type="select"
        value={role}
        options={options}
        onChange={setRole}
        singleSelect
        isRequired
      />
      <TextArea
        label="Description"
        placeholder="Enter description..."
        value={description}
        onChange={setDescription}
        isRequired
        height="70px"
      />
      <div>
        <Button
          onClick={() => setOpen(true)}
          variant="outlined"
          endIcon={<BookOpen size={18} />}
        >
          Open Popup
        </Button>
        <DraggablePopup
          open={open}
          onClose={() => setOpen(false)}
          title="Add Student"
          actions={
            <>
              <Button onClick={() => setOpen(false)} variant="outlined">
                Cancel
              </Button>
              <Button variant="contained">Save</Button>
            </>
          }
        >
          <Input label="Student Name" placeholder="Enter name" />
          <Input label="Amount" placeholder="Enter fee" />
        </DraggablePopup>
      </div>
      <Button variant="contained" colorType="primary">
        Save
      </Button>
      <Button fullWidth>Submit</Button>
      <Button size="sm" startIcon={<BookOpen size={18} />}>
        Small
      </Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <ChipComponent
        label="Chip"
        variant="contained"
        colorScheme="danger"
        size="md"
        rounded="sm"
        startIcon={<BookOpen size={18} />}
        endIcon={<BookOpen size={18} />}
      />
      <ChipComponent
        label="Chip"
        variant="outlined"
        colorScheme="danger"
        size="md"
        rounded="sm"
        startIcon={<BookOpen size={18} />}
        endIcon={<BookOpen size={18} />}
      />
      <ChipComponent
        label="Chip"
        variant="contained"
        colorScheme="completed"
        size="md"
        rounded="sm"
        startIcon={<BookOpen size={18} />}
        endIcon={<BookOpen size={18} />}
      />
      <ChipComponent
        label="Chip"
        variant="contained"
        colorScheme="primary"
        size="md"
        rounded="sm"
        startIcon={<BookOpen size={18} />}
        endIcon={<BookOpen size={18} />}
      />
      <ChipComponent
        label="Chip"
        variant="contained"
        colorScheme="yellow"
        size="md"
        rounded="sm"
        startIcon={<BookOpen size={18} />}
        endIcon={<BookOpen size={18} />}
      />
      <AvatarComponent name="John Doe" size="xs" shape="square" />
      <AvatarComponent name="John Doe" size="xs" shape="circle" />
      <AvatarComponent name="John Doe" size="xs" shape="rounded" />
      <AvatarComponent name="John Doe" size="lg" />
      <Box sx={{ mt: 4, mb: 2 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          ProgressBar
        </Typography>

        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          Label row + bar (Tuition Fees / 65%)
        </Typography>
        <ProgressBar
          label="Tuition Fees"
          valueLabel="65%"
          value={65}
          height={10}
          shape="pill"
          colorPreset="primary"
        />

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Custom height, rounded corners, explicit colors
        </Typography>
        <ProgressBar
          value={48}
          height={12}
          shape="rounded"
          barColor="#16a34a"
          trackColor="var(--border)"
        />

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Square shape, thin bar, numeric borderRadius (px)
        </Typography>
        <ProgressBar
          value={30}
          height={6}
          borderRadius={2}
          barColor="var(--light-primary)"
          trackColor="var(--hover)"
        />

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Presets: success / error / warning
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            maxWidth: 480,
          }}
        >
          <ProgressBar
            value={82}
            height={9}
            shape="pill"
            colorPreset="success"
          />
          <ProgressBar value={38} height={9} shape="pill" colorPreset="error" />
          <ProgressBar
            value={55}
            height={9}
            shape="pill"
            colorPreset="warning"
          />
        </Box>

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Trailing only (right-aligned)
        </Typography>
        <ProgressBar
          valueLabel="100%"
          value={100}
          height={8}
          colorPreset="success"
        />

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Indeterminate
        </Typography>
        <ProgressBar
          variant="indeterminate"
          height={8}
          shape="pill"
          colorPreset="primary"
        />

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Grouped row: month + stacked bars + values (groupLabel + rows)
        </Typography>
        <Box sx={{ maxWidth: 560, py: 1 }}>
          <ProgressBar
            groupLabel="Jan"
            rows={[
              {
                value: 90,
                endLabel: "$850k",
                barColor: "#16a34a",
                trackColor: "#e5e7eb",
              },
              {
                value: 24,
                endLabel: "$280k",
                barColor: "#dc2626",
                trackColor: "#e5e7eb",
              },
            ]}
            height={10}
            shape="pill"
          />
        </Box>

        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mt: 3, mb: 1 }}
        >
          Single bar with startLabel + endLabel (no extra Typography)
        </Typography>
        <Box sx={{ maxWidth: 560 }}>
          <ProgressBar
            startLabel="Q1"
            endLabel="$120k"
            value={60}
            height={10}
            shape="pill"
            colorPreset="primary"
            valueColumnWidth={80}
          />
        </Box>
      </Box>
      <Box>
        {/* Tabs */}
        <Tabs items={tabItems} value={tab} onChange={(e, val) => setTab(val)} />

        {/* Content */}
        <Box mt={2}>
          {tab === "students" && <div>Students Content</div>}
          {tab === "fees" && <div> Fees Content</div>}
          {tab === "reports" && <div> Reports Content</div>}
        </Box>
      </Box>
      <Box sx={{ mt: 4, mb: 2 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Card
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            alignItems: "stretch",
          }}
        >
          <Box sx={{ flex: "1 1 300px", maxWidth: 420, minWidth: 0 }}>
            <Card
              layout="metric"
              variant="outlined"
              title="Pending Fees"
              value="₹2,45,000"
              subtitle="-8% from last week"
              actions={
                <>
                  <Box sx={{ minWidth: 140, maxWidth: 200, flex: "0 1 auto" }}>
                    <CustomListInput
                      type="select"
                      singleSelect
                      value={feeTerm}
                      onChange={setFeeTerm}
                      options={[
                        { label: "All Terms", value: "all" },
                        { label: "Term 1", value: "t1" },
                        { label: "Term 2", value: "t2" },
                      ]}
                      className="card-metric-select"
                    />
                  </Box>
                  <IconButton
                    size="small"
                    aria-label="Receipts"
                    sx={{
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <Receipt size={18} strokeWidth={1.75} />
                  </IconButton>
                </>
              }
            />
          </Box>
          <Box sx={{ flex: "1 1 240px", maxWidth: 320, minWidth: 0 }}>
            <Card
              layout="stat"
              variant="outlined"
              title="Total Students"
              value="1,247"
            />
          </Box>
          <Box sx={{ flex: "1 1 100%", minWidth: 0, maxWidth: 720 }}>
            <Card
              layout="list"
              variant="outlined"
              title="Pre-Primary"
              leading={
                <AvatarComponent
                  name="Pre-Primary"
                  size="lg"
                  bgColor="#E0F2FE"
                  textColor="#1E40AF"
                />
              }
              chips={[
                { label: "3 Classes", size: "sm", rounded: "lg" },
                { label: "9 Sections", size: "sm", rounded: "lg" },
                { label: "198 Enrolled", size: "sm", rounded: "lg" },
              ]}
              trailing={
                <Button
                  variant="contained"
                  colorType="primary"
                  size="sm"
                  endIcon={<ArrowRight size={16} strokeWidth={2} />}
                >
                  View Classes
                </Button>
              }
            />
          </Box>
        </Box>
      </Box>
      <Box sx={{ mt: 4, mb: 2, maxWidth: "100%" }}>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
          DataTable (MUI X DataGrid)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Link + chip columns via <code>renderCell</code> helpers. Below: no
          checkboxes. Then: optional Actions column (edit row → inline inputs,
          delete removes row).
        </Typography>
        <DataTable
          rows={demoGridRows}
          columns={demoGridColumns}
          checkboxSelection
          height={440}
          pageSizeOptions={[5, 10, 25]}
          initialPaginationModel={{ page: 0, pageSize: 5 }}
        />
        <Box sx={{ mt: 3 }}>
          <DataTable
            rows={demoGridRows}
            columns={demoGridColumns}
            checkboxSelection={false}
            height={380}
            pageSizeOptions={[5, 10]}
            initialPaginationModel={{ page: 0, pageSize: 10 }}
          />
        </Box>
        <Box sx={{ mt: 3 }}>
          <DataTable
            rows={editableGridRows}
            columns={editableGridColumns}
            checkboxSelection
            showActionsColumn
            onProcessRowUpdate={handleProcessRowUpdate}
            onRowDelete={handleRowDelete}
            height={420}
            pageSizeOptions={[5, 10]}
            initialPaginationModel={{ page: 0, pageSize: 10 }}
          />
        </Box>
      </Box>
    </div>
  );
}
