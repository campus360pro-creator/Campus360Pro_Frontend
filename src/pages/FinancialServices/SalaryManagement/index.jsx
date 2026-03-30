import React, { useCallback, useMemo, useState } from "react";
import { Box } from "@mui/material";
import "./styles.scss";
import usePageTitle from "../../../hooks/usePageTitle";
import Card from "../../../components/Card";
import CustomListInput from "../../../components/Form/Select";
import Button from "../../../components/Form/Button";
import Input from "../../../components/Form/Input";
import Tabs from "../../../components/tabs";
import Typography from "../../../components/Typography";
import salaryManagementData from "../../../data/salaryManagement.json";
import Popup from "../../../components/Popup";
import { validateForm } from "../../../helpers/validation";
import Employees from "./tabs/employees";
import Advances from "./tabs/advances";
import Reports from "./tabs/reports";
import History from "./tabs/history";

const SALARY_TAB_ITEMS = [
  { value: "employees", label: "Employees" },
  { value: "advances", label: "Advances" },
  { value: "reports", label: "Reports" },
  { value: "history", label: "History" },
];

const MONTH_OPTIONS = [
  { label: "January", value: "january" },
  { label: "February", value: "february" },
  { label: "March", value: "march" },
];

const ADD_EMPLOYEE_FORM_RULES = [
  { key: "fullName", label: "Full Name", required: true },
  { key: "employeeId", label: "Employee ID", required: true },
  { key: "designation", label: "Designation", required: true },
  { key: "department", label: "Department", required: true },
  {
    key: "basicSalary",
    label: "Basic Salary",
    required: true,
    validate: (v) => {
      const n = Number(v);
      if (Number.isNaN(n)) return "Basic Salary must be a valid number";
      if (n <= 0) return "Basic Salary must be greater than 0";
      return null;
    },
  },
];

export default function SalaryManagement() {
  usePageTitle("Salary Management");

  const kpis = salaryManagementData.kpis;

  const [payrollMonth, setPayrollMonth] = useState("january");
  const [processedMonth, setProcessedMonth] = useState("january");
  const [activeTab, setActiveTab] = useState(SALARY_TAB_ITEMS[0].value);
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);

  const [empFullName, setEmpFullName] = useState("");
  const [empId, setEmpId] = useState("EMP001");
  const [empDesignation, setEmpDesignation] = useState("");
  const [empDepartment, setEmpDepartment] = useState("");
  const [empBasicSalary, setEmpBasicSalary] = useState(75000);
  const [addEmployeeErrors, setAddEmployeeErrors] = useState({});

  const DESIGNATION_OPTIONS = useMemo(
    () => [
      { label: "Select designation", value: "" },
      { label: "Teacher", value: "Teacher" },
      { label: "Accountant", value: "Accountant" },
      { label: "Administrator", value: "Administrator" },
      { label: "HR", value: "HR" },
    ],
    [],
  );

  const DEPARTMENT_OPTIONS = useMemo(
    () => [
      { label: "Select department", value: "" },
      { label: "Academics", value: "Academics" },
      { label: "Finance", value: "Finance" },
      { label: "Administration", value: "Administration" },
      { label: "Operations", value: "Operations" },
    ],
    [],
  );

  const clearAddEmployeeFieldError = useCallback((fieldKey) => {
    setAddEmployeeErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  }, []);

  const openAddEmployee = useCallback(() => {
    setEmpFullName("");
    setEmpId("EMP001");
    setEmpDesignation("");
    setEmpDepartment("");
    setEmpBasicSalary(75000);
    setAddEmployeeErrors({});
    setIsAddEmployeeOpen(true);
  }, []);

  const closeAddEmployee = useCallback(() => {
    setAddEmployeeErrors({});
    setIsAddEmployeeOpen(false);
  }, []);

  const handleAddEmployeeSubmit = useCallback(() => {
    const values = {
      fullName: empFullName,
      employeeId: empId,
      designation: empDesignation,
      department: empDepartment,
      basicSalary: empBasicSalary,
    };
    const { ok, errors } = validateForm(values, ADD_EMPLOYEE_FORM_RULES);
    if (!ok) {
      setAddEmployeeErrors(errors);
      return;
    }
    setAddEmployeeErrors({});
    setIsAddEmployeeOpen(false);
  }, [empFullName, empId, empDesignation, empDepartment, empBasicSalary]);

  const cards = useMemo(
    () => [
      {
        id: "totalEmployees",
        title: "Total Employees",
        value: String(kpis.totalEmployees ?? "—"),
        actions: null,
      },
      {
        id: "monthlyPayroll",
        title: "Monthly Payroll",
        value: String(kpis.monthlyPayroll ?? "—"),
        actions: (
          <Box sx={{ minWidth: 120, maxWidth: 160, flex: "0 1 auto" }}>
            <CustomListInput
              type="select"
              singleSelect
              value={payrollMonth}
              onChange={setPayrollMonth}
              options={MONTH_OPTIONS}
              className="card-metric-select"
            />
          </Box>
        ),
      },
      {
        id: "pendingAdvances",
        title: "Pending Advances",
        value: String(kpis.pendingAdvances ?? "—"),
        actions: null,
      },
      {
        id: "processedThisMonth",
        title: "Processed This Month",
        value: String(kpis.processedThisMonth ?? "—"),
        actions: (
          <Box sx={{ minWidth: 120, maxWidth: 160, flex: "0 1 auto" }}>
            <CustomListInput
              type="select"
              singleSelect
              value={processedMonth}
              onChange={setProcessedMonth}
              options={MONTH_OPTIONS}
              className="card-metric-select"
            />
          </Box>
        ),
      },
    ],
    [kpis, payrollMonth, processedMonth],
  );

  return (
    <Box className="salary-mgmt">
      <Box className="salary-mgmt__top">
        <Box className="salary-mgmt__top-inner">
          <Button
            colorType="primary"
            variant="contained"
            size="md"
            className="salary-mgmt__add-btn"
            onClick={openAddEmployee}
          >
            Add Employee
          </Button>

          <Box className="salary-mgmt__cards">
            {cards.map((c) => (
              <Box key={c.id} className="salary-mgmt__card-slot">
                <Card
                  layout="metric"
                  variant="outlined"
                  title={
                    <Box className="salary-mgmt-card__title-row">
                      <Typography as="span" size="lg" weight="medium" color="label">
                        {c.title}
                      </Typography>
                    </Box>
                  }
                  value={c.value}
                  actions={c.actions}
                  className="salary-mgmt-card"
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Popup
        open={isAddEmployeeOpen}
        onClose={closeAddEmployee}
        title="Add Employee"
        width="720px"
        actions={
          <Box className="salary-mgmt-add-employee__footer">
            <Button
              type="button"
              variant="outlined"
              colorType="secondary"
              size="md"
              onClick={closeAddEmployee}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="contained"
              colorType="primary"
              size="md"
              onClick={handleAddEmployeeSubmit}
            >
              Add Employee
            </Button>
          </Box>
        }
      >
        <Box className="salary-mgmt-add-employee">
          <Box className="salary-mgmt-add-employee__grid">
            <Box className="salary-mgmt-add-employee__field">
              <Input
                label="Full Name"
                placeholder="Enter full name"
                value={empFullName}
                onChange={(v) => {
                  clearAddEmployeeFieldError("fullName");
                  setEmpFullName(v);
                }}
                error={addEmployeeErrors.fullName}
              />
            </Box>
            <Box className="salary-mgmt-add-employee__field">
              <Input
                label="Employee ID"
                value={empId}
                onChange={(v) => {
                  clearAddEmployeeFieldError("employeeId");
                  setEmpId(v);
                }}
                error={addEmployeeErrors.employeeId}
              />
            </Box>
            <Box className="salary-mgmt-add-employee__field">
              <CustomListInput
                label="Designation"
                type="select"
                singleSelect
                value={empDesignation}
                onChange={(v) => {
                  clearAddEmployeeFieldError("designation");
                  setEmpDesignation(v);
                }}
                options={DESIGNATION_OPTIONS}
                placeholder="Select designation"
                error={addEmployeeErrors.designation}
              />
            </Box>
            <Box className="salary-mgmt-add-employee__field">
              <CustomListInput
                label="Department"
                type="select"
                singleSelect
                value={empDepartment}
                onChange={(v) => {
                  clearAddEmployeeFieldError("department");
                  setEmpDepartment(v);
                }}
                options={DEPARTMENT_OPTIONS}
                placeholder="Select department"
                error={addEmployeeErrors.department}
              />
            </Box>
            <Box className="salary-mgmt-add-employee__field salary-mgmt-add-employee__field--full">
              <Input
                label="Basic Salary"
                type="number"
                value={empBasicSalary}
                onChange={(v) => {
                  clearAddEmployeeFieldError("basicSalary");
                  setEmpBasicSalary(v);
                }}
                placeholder="75000"
                error={addEmployeeErrors.basicSalary}
              />
            </Box>
          </Box>
        </Box>
      </Popup>

      <Box className="salary-mgmt__tabs-section">
        <Tabs
          items={SALARY_TAB_ITEMS}
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          ariaLabel="Salary management sections"
        />

        <Box mt={2} className="salary-mgmt__tab-body">
          {activeTab === "employees" && <Employees />}
          {activeTab === "advances" && <Advances />}
          {activeTab === "reports" && <Reports />}
          {activeTab === "history" && <History />}
        </Box>
      </Box>
    </Box>
  );
}