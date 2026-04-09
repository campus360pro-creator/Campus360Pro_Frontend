import { useMemo, useState, useCallback } from "react";
import {
  Users,
  Shield,
  Truck,
  BookOpen,
  Beaker,
  Calendar,
  ChevronRight,
  Search,
  Plus,
  X,
  Edit,
  ArrowLeft,
  Phone,
  Briefcase,
  Building,
} from "lucide-react";
import operationalData from "../../../../data/operationalStaff.json";
import Input from "../../../../components/Form/Input";
import CustomListInput from "../../../../components/Form/Select";
import "./operationalStaff.scss";

const ICON_BY_CATEGORY_ID = {
  "support-housekeeping": Users,
  "security-safety": Shield,
  transport: Truck,
  "library-support": BookOpen,
  "lab-support": Beaker,
  "ground-event": Calendar,
};

function cloneStaffMap(src) {
  const next = {};
  Object.keys(src).forEach((k) => {
    next[k] = src[k].map((row) => ({ ...row }));
  });
  return next;
}

export default function OperationalStaffView() {
  const [currentStep, setCurrentStep] = useState("categories");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [employmentFilter, setEmploymentFilter] = useState("all");
  const [shiftFilter, setShiftFilter] = useState("all");
  const [staffByCategory, setStaffByCategory] = useState(() =>
    cloneStaffMap(operationalData.staffByCategory),
  );

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    employmentType: "Permanent",
    shift: "Morning",
    phone: "",
    emergencyContact: "",
    address: "",
    assignedArea: "",
    supervisor: "",
    joiningDate: "",
    status: "Active",
  });
  const [formErrors, setFormErrors] = useState({});

  const categories = operationalData.categories;

  const validateField = (field, value) => {
    let error = "";
    switch (field) {
      case "name":
      case "role":
        if (!value || String(value).trim() === "") error = "This field is required";
        break;
      case "phone":
      case "emergencyContact":
        if (!value || String(value).trim() === "") {
          error = "This field is required";
        } else {
          const digitsOnly = String(value).replace(/[\s\-+()]/g, "");
          if (digitsOnly.length !== 10) error = "Phone number must be 10 digits";
        }
        break;
      case "assignedArea":
      case "joiningDate":
        if (!value || String(value).trim() === "") error = "This field is required";
        break;
      default:
        break;
    }
    return error;
  };

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    const requiredFields = [
      "name",
      "role",
      "phone",
      "emergencyContact",
      "assignedArea",
      "joiningDate",
    ];
    requiredFields.forEach((field) => {
      const err = validateField(field, formData[field]);
      if (err) errors[field] = err;
    });
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentStep("staffTable");
    setSearchTerm("");
    setEmploymentFilter("all");
    setShiftFilter("all");
  };

  const handleBackToCategories = () => {
    setCurrentStep("categories");
    setSelectedCategory(null);
  };

  const handleViewStaff = (staff) => {
    setSelectedStaff(staff);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setSelectedStaff(null), 300);
  };

  const handleOpenAddStaff = () => {
    setFormData({
      name: "",
      role: "",
      employmentType: "Permanent",
      shift: "Morning",
      phone: "",
      emergencyContact: "",
      address: "",
      assignedArea: "",
      supervisor: "",
      joiningDate: "",
      status: "Active",
    });
    setFormErrors({});
    setIsAddStaffOpen(true);
  };

  const handleCloseAddStaff = () => setIsAddStaffOpen(false);

  const handleSubmitStaff = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const catId = selectedCategory?.id;
    if (!catId) return;
    const newRow = {
      id: Date.now(),
      name: formData.name.trim(),
      role: formData.role.trim(),
      department: selectedCategory.title,
      employmentType: formData.employmentType,
      shift: formData.shift,
      status: formData.status,
      joiningDate: formData.joiningDate,
      phone: formData.phone.trim(),
      emergencyContact: formData.emergencyContact.trim(),
      address: formData.address.trim() || null,
      assignedArea: formData.assignedArea.trim(),
      supervisor: formData.supervisor.trim() || "N/A",
    };
    setStaffByCategory((prev) => ({
      ...prev,
      [catId]: [...(prev[catId] ?? []), newRow],
    }));
    handleCloseAddStaff();
  };

  const getFilteredStaff = useMemo(() => {
    if (!selectedCategory) return [];
    let staff = staffByCategory[selectedCategory.id] || [];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      staff = staff.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.role.toLowerCase().includes(q),
      );
    }
    if (employmentFilter !== "all") {
      staff = staff.filter((s) => s.employmentType === employmentFilter);
    }
    if (shiftFilter !== "all") {
      staff = staff.filter((s) => s.shift === shiftFilter);
    }
    return staff;
  }, [
    selectedCategory,
    staffByCategory,
    searchTerm,
    employmentFilter,
    shiftFilter,
  ]);

  const getEmploymentBadgeClass = (type) => {
    switch (type) {
      case "Permanent":
        return "badgePermanent";
      case "Contract":
        return "badgeContract";
      case "Daily Wage":
        return "badgeDaily";
      case "Outsourced":
        return "badgeOutsourced";
      default:
        return "badgePermanent";
    }
  };

  const columns = [
    { key: "name", header: "Name", align: "left", cellClassName: "nameTd" },
    { key: "role", header: "Role", align: "left" },
    { key: "department", header: "Department", align: "left" },
    {
      key: "status",
      header: "Status",
      align: "left",
      render: (row) => (
        <span
          className={`status ${row.status === "Active" ? "statusActive" : "statusInactive"}`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Action",
      align: "left",
      render: (row) => (
        <button
          type="button"
          className="viewBtn"
          style={{ color: "var(--primary)" }}
          onClick={() => handleViewStaff(row)}
        >
          View Details
        </button>
      ),
    },
  ];

  const renderCell = useCallback((row, col) => {
    if (col.render) return col.render(row);
    return row[col.key];
  }, []);

  return (
    <div className="container">
      <div className="contentWrapper">
        {currentStep === "categories" && (
          <>
            <div className="header">
              <div className="title">Operational Staff</div>
              <p className="subtitle">
                Manage operational staff across different categories
              </p>
            </div>
            <div className="grid">
              {categories.map((category) => {
                const IconComponent =
                  ICON_BY_CATEGORY_ID[category.id] ?? Users;
                return (
                  <div
                    key={category.id}
                    role="button"
                    tabIndex={0}
                    className="card"
                    onClick={() => handleCategoryClick(category)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        handleCategoryClick(category);
                    }}
                  >
                    <div className="cardContent">
                      <div
                        className="iconWrapper"
                        style={{ backgroundColor: `${category.color}15` }}
                      >
                        <IconComponent size={24} color={category.color} />
                      </div>
                      <div>
                        <div className="cardTitle">{category.title}</div>
                        <p className="cardCount">{category.count} Staff</p>
                      </div>
                    </div>
                    <ChevronRight size={20} color="#9CA3AF" />
                  </div>
                );
              })}
            </div>
          </>
        )}

        {currentStep === "staffTable" && selectedCategory && (
          <>
            <div className="tableHeader">
              <button
                type="button"
                className="backBtn"
                style={{ color: "var(--primary)" }}
                onClick={handleBackToCategories}
              >
                <ArrowLeft size={16} />
                Back to Categories
              </button>
              <div className="headerTop">
                <div>
                  <div className="title">{selectedCategory.title}</div>
                  <p className="subtitle">
                    Manage {selectedCategory.title.toLowerCase()} and their
                    assignments
                  </p>
                </div>
                <button
                  type="button"
                  className="btnPrimary"
                  style={{ backgroundColor: "var(--primary)" }}
                  onClick={handleOpenAddStaff}
                >
                  <Plus size={18} />
                  Add Staff
                </button>
              </div>
            </div>

            <div className="filters">
              <div className="searchBox">
                <Input
                  placeholder="Search by name or role..."
                  value={searchTerm}
                  onChange={setSearchTerm}
                  startIcon={<Search size={18} />}
                />
              </div>
              <CustomListInput
                type="select"
                singleSelect
                value={employmentFilter}
                onChange={setEmploymentFilter}
                options={[
                  { value: "all", label: "All Employment Types" },
                  { value: "Permanent", label: "Permanent" },
                  { value: "Contract", label: "Contract" },
                  { value: "Daily Wage", label: "Daily Wage" },
                  { value: "Outsourced", label: "Outsourced" },
                ]}
                className="select"
              />
              <CustomListInput
                type="select"
                singleSelect
                value={shiftFilter}
                onChange={setShiftFilter}
                options={[
                  { value: "all", label: "All Shifts" },
                  { value: "Morning", label: "Morning" },
                  { value: "Evening", label: "Evening" },
                  { value: "Night", label: "Night" },
                ]}
                className="select"
              />
            </div>

            <div className="tableWrapper">
              {getFilteredStaff.length === 0 ? (
                <div className="empty">
                  No staff found matching your criteria
                </div>
              ) : (
                <table className="table">
                  <thead>
                    <tr>
                      {columns.map((c) => (
                        <th key={c.key} className="th">
                          {c.header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredStaff.map((row) => (
                      <tr key={row.id}>
                        {columns.map((col) => (
                          <td
                            key={col.key}
                            className={
                              col.cellClassName === "nameTd" ? "nameTd td" : "td"
                            }
                          >
                            {renderCell(row, col)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>

      {isDrawerOpen && selectedStaff && (
        <div className="modal" role="presentation" onClick={handleCloseDrawer}>
          <div
            className="modalContent"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="closeBtn"
              onClick={handleCloseDrawer}
            >
              <X size={20} />
            </button>
            <div className="modalHeader">
              <div className="modalHeaderInfo">
                <h2 className="modalName">{selectedStaff.name}</h2>
                <p className="modalRole">{selectedStaff.role}</p>
                <span
                  className={`status ${selectedStaff.status === "Active" ? "statusActive" : "statusInactive"}`}
                >
                  {selectedStaff.status}
                </span>
              </div>
            </div>
            <div className="modalBody">
              <div className="section">
                <h3 className="sectionTitle">
                  <Briefcase size={16} color="#6B7280" />
                  Employment Details
                </h3>
                <div className="infoGrid">
                  <div className="infoRow">
                    <span className="infoLabel">Employment Type</span>
                    <span
                      className={`badge ${getEmploymentBadgeClass(selectedStaff.employmentType)}`}
                    >
                      {selectedStaff.employmentType}
                    </span>
                  </div>
                  <div className="infoRow">
                    <span className="infoLabel">Shift</span>
                    <span className="infoValue">{selectedStaff.shift}</span>
                  </div>
                  <div className="infoRow">
                    <span className="infoLabel">Department</span>
                    <span className="infoValue">{selectedStaff.department}</span>
                  </div>
                  <div className="infoRow">
                    <span className="infoLabel">Staff Category</span>
                    <span className="infoValue">Operational Staff</span>
                  </div>
                  <div className="infoRow">
                    <span className="infoLabel">Joining Date</span>
                    <span className="infoValue">{selectedStaff.joiningDate}</span>
                  </div>
                </div>
              </div>
              <div className="section">
                <h3 className="sectionTitle">
                  <Phone size={16} color="#6B7280" />
                  Contact Information
                </h3>
                <div className="infoGrid">
                  <div className="infoRow">
                    <span className="infoLabel">Phone Number</span>
                    <span className="infoValue">{selectedStaff.phone}</span>
                  </div>
                  <div className="infoRow">
                    <span className="infoLabel">Emergency Contact</span>
                    <span className="infoValue">
                      {selectedStaff.emergencyContact}
                    </span>
                  </div>
                  {selectedStaff.address && (
                    <div className="infoRow">
                      <span className="infoLabel">Address</span>
                      <span className="infoValue">{selectedStaff.address}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="section">
                <h3 className="sectionTitle">
                  <Building size={16} color="#6B7280" />
                  Assignment Details
                </h3>
                <div className="infoGrid">
                  <div className="infoRow">
                    <span className="infoLabel">Assigned Area / Block</span>
                    <span className="infoValue">{selectedStaff.assignedArea}</span>
                  </div>
                  <div className="infoRow">
                    <span className="infoLabel">Supervisor</span>
                    <span className="infoValue">{selectedStaff.supervisor}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modalFooter">
              <button type="button" className="btnFooterPrimary" style={{ backgroundColor: "var(--primary)" }}>
                <Edit size={18} />
                Edit Staff
              </button>
              <button
                type="button"
                className="btnSecondary"
                onClick={handleCloseDrawer}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddStaffOpen && (
        <div
          className="modal"
          role="presentation"
          onClick={handleCloseAddStaff}
        >
          <div
            className="modalContent addStaffModal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="closeBtn"
              onClick={handleCloseAddStaff}
            >
              <X size={20} />
            </button>
            <div className="modalHeader">
              <div className="modalHeaderInfo">
                <h2 className="modalName">Add New Staff</h2>
                <p className="modalRole">
                  {selectedCategory?.title || "Operational Staff"}
                </p>
              </div>
            </div>
            <form onSubmit={handleSubmitStaff} noValidate>
              <div className="modalBody">
                <div className="section">
                  <h3 className="sectionTitle">
                    <Briefcase size={16} color="#6B7280" />
                    Basic Information
                  </h3>
                  <div className="formGrid">
                    <div className="formField">
                      <label className="formLabel" htmlFor="op-staff-name">
                        Full Name <span className="required-asterisk">*</span>
                      </label>
                      <Input
                        id="op-staff-name"
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={(v) => handleFormChange("name", v)}
                        error={formErrors.name}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel" htmlFor="op-staff-role">
                        Role <span className="required-asterisk">*</span>
                      </label>
                      <Input
                        id="op-staff-role"
                        placeholder="e.g., Driver, Security Guard"
                        value={formData.role}
                        onChange={(v) => handleFormChange("role", v)}
                        error={formErrors.role}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">
                        Employment Type{" "}
                        <span className="required-asterisk">*</span>
                      </label>
                      <CustomListInput
                        type="select"
                        singleSelect
                        value={formData.employmentType}
                        onChange={(v) => handleFormChange("employmentType", v)}
                        options={[
                          { value: "Permanent", label: "Permanent" },
                          { value: "Contract", label: "Contract" },
                          { value: "Daily Wage", label: "Daily Wage" },
                          { value: "Outsourced", label: "Outsourced" },
                        ]}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">
                        Shift <span className="required-asterisk">*</span>
                      </label>
                      <CustomListInput
                        type="select"
                        singleSelect
                        value={formData.shift}
                        onChange={(v) => handleFormChange("shift", v)}
                        options={[
                          { value: "Morning", label: "Morning" },
                          { value: "Evening", label: "Evening" },
                          { value: "Night", label: "Night" },
                        ]}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel" htmlFor="op-staff-join">
                        Joining Date{" "}
                        <span className="required-asterisk">*</span>
                      </label>
                      <Input
                        id="op-staff-join"
                        type="date"
                        value={formData.joiningDate}
                        onChange={(v) => handleFormChange("joiningDate", v)}
                        error={formErrors.joiningDate}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">
                        Status <span className="required-asterisk">*</span>
                      </label>
                      <CustomListInput
                        type="select"
                        singleSelect
                        value={formData.status}
                        onChange={(v) => handleFormChange("status", v)}
                        options={[
                          { value: "Active", label: "Active" },
                          { value: "Inactive", label: "Inactive" },
                        ]}
                      />
                    </div>
                  </div>
                </div>
                <div className="section">
                  <h3 className="sectionTitle">
                    <Phone size={16} color="#6B7280" />
                    Contact Information
                  </h3>
                  <div className="formGrid">
                    <div className="formField">
                      <label className="formLabel" htmlFor="op-staff-phone">
                        Phone Number{" "}
                        <span className="required-asterisk">*</span>
                      </label>
                      <Input
                        id="op-staff-phone"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(v) => handleFormChange("phone", v)}
                        error={formErrors.phone}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel" htmlFor="op-staff-em">
                        Emergency Contact{" "}
                        <span className="required-asterisk">*</span>
                      </label>
                      <Input
                        id="op-staff-em"
                        placeholder="+91 98765 43211"
                        value={formData.emergencyContact}
                        onChange={(v) => handleFormChange("emergencyContact", v)}
                        error={formErrors.emergencyContact}
                      />
                    </div>
                    <div
                      className="formField"
                      style={{ gridColumn: "1 / -1" }}
                    >
                      <label className="formLabel" htmlFor="op-staff-addr">
                        Address
                      </label>
                      <Input
                        id="op-staff-addr"
                        placeholder="Enter full address (optional)"
                        value={formData.address}
                        onChange={(v) => handleFormChange("address", v)}
                      />
                    </div>
                  </div>
                </div>
                <div className="section">
                  <h3 className="sectionTitle">
                    <Building size={16} color="#6B7280" />
                    Assignment Details
                  </h3>
                  <div className="formGrid">
                    <div
                      className="formField"
                      style={{ gridColumn: "1 / -1" }}
                    >
                      <label className="formLabel" htmlFor="op-staff-area">
                        Assigned Area / Block{" "}
                        <span className="required-asterisk">*</span>
                      </label>
                      <Input
                        id="op-staff-area"
                        placeholder="e.g., Route 3 - Gachibowli to School"
                        value={formData.assignedArea}
                        onChange={(v) => handleFormChange("assignedArea", v)}
                        error={formErrors.assignedArea}
                      />
                    </div>
                    <div
                      className="formField"
                      style={{ gridColumn: "1 / -1" }}
                    >
                      <label className="formLabel" htmlFor="op-staff-sup">
                        Supervisor
                      </label>
                      <Input
                        id="op-staff-sup"
                        placeholder="Enter supervisor name (or N/A)"
                        value={formData.supervisor}
                        onChange={(v) => handleFormChange("supervisor", v)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="modalFooter">
                <button
                  type="button"
                  className="btnSecondary"
                  onClick={handleCloseAddStaff}
                >
                  Cancel
                </button>
                <button type="submit" className="btnFooterPrimary" style={{ backgroundColor: "var(--primary)" }}>
                  <Plus size={18} />
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


