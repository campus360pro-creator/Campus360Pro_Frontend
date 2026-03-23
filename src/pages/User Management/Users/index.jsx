import React, { useState, useRef, useEffect } from "react";
import ActivityLog from "../ActivityLog";
import Permissions from "../Permissions";
import "./style.scss";

// Mock Data
const INITIAL_USERS = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@school.edu",
    initials: "SJ",
    role: "Admin",
    status: "Active",
    department: "Administration",
    lastActive: "Jan 15, 2024, 04:00 PM",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@school.edu",
    initials: "MC",
    role: "Teacher",
    status: "Active",
    department: "Mathematics",
    lastActive: "Jan 15, 2024, 02:45 PM",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.rodriguez@school.edu",
    initials: "ER",
    role: "Accountant",
    status: "Active",
    department: "Finance",
    lastActive: "Jan 14, 2024, 10:15 PM",
  },
  {
    id: 4,
    name: "David Kim",
    email: "david.kim@school.edu",
    initials: "DK",
    role: "Student",
    status: "Inactive",
    department: "Grade 10",
    lastActive: "Jan 12, 2024, 09:30 AM",
  },
  {
    id: 5,
    name: "Jessica Lee",
    email: "jessica.lee@school.edu",
    initials: "JL",
    role: "Parent",
    status: "Active",
    department: "-",
    lastActive: "Jan 10, 2024, 06:20 PM",
  },
];

const Users = () => {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Tab State
  const [activeTab, setActiveTab] = useState("users");

  // Actions State
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [userToEdit, setUserToEdit] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [isBulkActionsOpen, setIsBulkActionsOpen] = useState(false);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);

  const bulkMenuRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "Student",
    department: "",
    phone: "",
    tempPassword: "",
  });

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close Row Menu
      if (
        activeMenuId !== null &&
        !event.target.closest(".row-actions-container")
      ) {
        setActiveMenuId(null);
      }
      // Close Bulk Menu
      if (
        isBulkActionsOpen &&
        !event.target.closest(".bulk-actions-container")
      ) {
        setIsBulkActionsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeMenuId, isBulkActionsOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveUser = () => {
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.role) {
      alert("Please fill in required fields");
      return;
    }

    if (userToEdit) {
      // Edit
      setUsers(
        users.map((u) =>
          u.id === userToEdit.id
            ? {
                ...u,
                name: formData.fullName,
                email: formData.email,
                role: formData.role,
                department: formData.department || "-",
                initials: formData.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .substring(0, 2)
                  .toUpperCase(),
              }
            : u,
        ),
      );
    } else {
      // Create
      const newUser = {
        id: users.length + 1,
        name: formData.fullName,
        email: formData.email,
        initials: formData.fullName
          .split(" ")
          .map((n) => n[0])
          .join("")
          .substring(0, 2)
          .toUpperCase(),
        role: formData.role,
        status: "Active",
        department: formData.department || "-",
        lastActive: new Date().toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      };
      setUsers([newUser, ...users]); // Add to top
    }
    closeModal();
  };

  const openAddModal = () => {
    setUserToEdit(null);
    setFormData({
      fullName: "",
      email: "",
      role: "Student",
      department: "",
      phone: "",
      tempPassword: "",
    });
    setIsAddModalOpen(true);
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setUserToEdit(null);
  };

  // Row Actions
  const handleMenuClick = (e, userId) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === userId ? null : userId);
  };

  const handleEditUser = (user) => {
    setUserToEdit(user);
    setFormData({
      fullName: user.name,
      email: user.email,
      role: user.role,
      department: user.department !== "-" ? user.department : "",
      phone: "",
      tempPassword: "",
    });
    setIsAddModalOpen(true);
    setActiveMenuId(null);
  };

  const handlePermissions = () => setActiveMenuId(null);
  const handleResetPassword = () => {
    alert("Password reset link sent.");
    setActiveMenuId(null);
  };

  const handleDeactivate = (user) => {
    setUsers(
      users.map((u) =>
        u.id === user.id
          ? {
              ...u,
              status: u.status === "Active" ? "Inactive" : "Active",
            }
          : u,
      ),
    );
    setActiveMenuId(null);
  };

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setActiveMenuId(null);
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      setUsers(users.filter((u) => u.id !== userToDelete.id));
      setUserToDelete(null);
    }
  };

  // Selection
  const handleSelectAll = (e) => {
    if (e.target.checked) setSelectedUserIds(users.map((u) => u.id));
    else setSelectedUserIds([]);
  };

  const handleSelectRow = (id) => {
    if (selectedUserIds.includes(id))
      setSelectedUserIds(selectedUserIds.filter((uid) => uid !== id));
    else setSelectedUserIds([...selectedUserIds, id]);
  };

  // Bulk Actions
  const handleBulkActivate = () => {
    setUsers(
      users.map((u) =>
        selectedUserIds.includes(u.id) ? { ...u, status: "Active" } : u,
      ),
    );
    setSelectedUserIds([]);
    setIsBulkActionsOpen(false);
  };

  const handleBulkDeactivate = () => {
    setUsers(
      users.map((u) =>
        selectedUserIds.includes(u.id) ? { ...u, status: "Inactive" } : u,
      ),
    );
    setSelectedUserIds([]);
    setIsBulkActionsOpen(false);
  };

  const handleBulkDelete = () => {
    setShowBulkDeleteConfirm(true);
    setIsBulkActionsOpen(false);
  };

  const confirmBulkDelete = () => {
    setUsers(users.filter((u) => !selectedUserIds.includes(u.id)));
    setSelectedUserIds([]);
    setShowBulkDeleteConfirm(false);
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case "Admin":
        return "badge--red";
      case "Teacher":
        return "badge--green";
      case "Accountant":
        return "badge--blue";
      case "Student":
        return "badge--gray";
      case "Parent":
        return "badge--orange";
      default:
        return "badge--gray";
    }
  };

  return (
    <div className="users-page">
      <div className="users-page__header">
        {/* Title & Tabs */}
        <div className="users-page__title-row">
          <div className="users-page__page-title">
            <h1>User Management</h1>
            <p>Manage users, roles, and permissions across your organization</p>
          </div>
          <div className="users-page__tabs">
            <button
              className={`tab-btn ${activeTab === "users" ? "tab-btn--active" : ""}`}
              onClick={() => setActiveTab("users")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Users
            </button>
            <button
              className={`tab-btn ${activeTab === "permissions" ? "tab-btn--active" : ""}`}
              onClick={() => setActiveTab("permissions")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              Permissions
            </button>
            <button
              className={`tab-btn ${activeTab === "activity" ? "tab-btn--active" : ""}`}
              onClick={() => setActiveTab("activity")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              Activity Log
            </button>
          </div>
        </div>

        {/* Only Show Controls for Users Tab */}
        {activeTab === "users" && (
          <div className="users-page__controls-row">
            <div className="users-page__search-container">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                placeholder="Search users..."
                className="users-page__search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="users-page__filters">
              <select className="dropdown">
                <option>All Roles</option>
              </select>
              <select className="dropdown">
                <option>All Status</option>
              </select>

              {/* Bulk Actions Dropdown */}
              <div className="bulk-actions-container" ref={bulkMenuRef}>
                <button
                  className="btn-bulk"
                  disabled={selectedUserIds.length === 0}
                  onClick={() => setIsBulkActionsOpen(!isBulkActionsOpen)}
                >
                  Bulk Actions ({selectedUserIds.length})
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>

                {isBulkActionsOpen && (
                  <div className="popover-menu popover-menu--bulk">
                    <button className="menu-item" onClick={handleBulkActivate}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Activate Users
                    </button>
                    <button
                      className="menu-item"
                      onClick={handleBulkDeactivate}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                      </svg>
                      Deactivate Users
                    </button>
                    <button
                      className="menu-item menu-item--danger"
                      onClick={handleBulkDelete}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                      Delete Users
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="users-page__actions">
              <button className="btn btn--secondary">Export</button>
              <button className="btn btn--secondary">Import</button>
              <button className="btn btn--primary" onClick={openAddModal}>
                + Add User
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Content Rendering Based on Active Tab */}
      {activeTab === "users" ? (
        <div className="users-page__table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th className="checkbox-col">
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={
                      selectedUserIds.length === users.length &&
                      users.length > 0
                    }
                    ref={(input) => {
                      if (input)
                        input.indeterminate =
                          selectedUserIds.length > 0 &&
                          selectedUserIds.length < users.length;
                    }}
                  />
                </th>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Department</th>
                <th>Last Active</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users
                .filter((u) =>
                  u.name.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                .map((user) => (
                  <tr
                    key={user.id}
                    style={{
                      backgroundColor: selectedUserIds.includes(user.id)
                        ? "rgba(37, 99, 235, 0.04)"
                        : "transparent",
                    }}
                  >
                    <td className="checkbox-col">
                      <input
                        type="checkbox"
                        checked={selectedUserIds.includes(user.id)}
                        onChange={() => handleSelectRow(user.id)}
                      />
                    </td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">{user.initials}</div>
                        <div className="user-details">
                          <div className="user-name">{user.name}</div>
                          <div className="user-email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${getRoleBadgeClass(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${user.status === "Active" ? "badge--green" : "badge--gray"}`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>{user.department}</td>
                    <td style={{ color: "#6b7280" }}>{user.lastActive}</td>
                    <td
                      style={{
                        width: "60px",
                        textAlign: "center",
                        padding: "0 10px",
                      }}
                    >
                      <div className="row-actions-container">
                        <button
                          className={`btn-icon ${activeMenuId === user.id ? "btn-icon--active" : ""}`}
                          onClick={(e) => handleMenuClick(e, user.id)}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="1"></circle>
                            <circle cx="12" cy="5" r="1"></circle>
                            <circle cx="12" cy="19" r="1"></circle>
                          </svg>
                        </button>

                        {activeMenuId === user.id && (
                          <div className="popover-menu popover-menu--row">
                            <button
                              className="menu-item"
                              onClick={() => handleEditUser(user)}
                            >
                              Edit User
                            </button>
                            <button
                              className="menu-item"
                              onClick={handlePermissions}
                            >
                              Permissions
                            </button>
                            <button
                              className="menu-item"
                              onClick={handleResetPassword}
                            >
                              Reset Password
                            </button>
                            <div className="menu-divider"></div>
                            <button
                              className="menu-item"
                              onClick={() => handleDeactivate(user)}
                            >
                              {user.status === "Active"
                                ? "Deactivate"
                                : "Activate"}
                            </button>
                            <button
                              className="menu-item menu-item--danger"
                              onClick={() => handleDeleteClick(user)}
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === "activity" ? (
        <ActivityLog />
      ) : (
        <Permissions />
      )}

      {/* Main Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal__header">
              <h2 className="modal__title">
                {userToEdit ? "Edit User" : "Create New User"}
              </h2>
              <button className="modal__close" onClick={closeModal}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal__content">
              <div className="form-grid">
                <div className="form-group form-group--full">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Ex: Sarah Johnson"
                  />
                </div>
                <div className="form-group form-group--full">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Ex: sarah@school.edu"
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                  >
                    <option value="Admin">Admin</option>
                    <option value="Teacher">Teacher</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Student">Student</option>
                    <option value="Parent">Parent</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder="Ex: Mathematics"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="form-group">
                  <label>Temporary Password</label>
                  <div className="password-input">
                    <input
                      type="password"
                      name="tempPassword"
                      value={formData.tempPassword}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                    />
                    <button className="eye-btn">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal__footer">
              <button className="btn btn--secondary" onClick={closeModal}>
                Cancel
              </button>
              <button className="btn btn--primary" onClick={handleSaveUser}>
                {userToEdit ? "Save Changes" : "Create User"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {(userToDelete || showBulkDeleteConfirm) && (
        <div className="modal-overlay">
          <div className="modal modal--small">
            <div
              className="modal__header"
              style={{
                justifyContent: "center",
                borderBottom: "none",
                paddingBottom: 0,
              }}
            >
              <h2 className="modal__title">Confirm Deletion</h2>
            </div>
            <div className="modal__content">
              <p style={{ color: "#6b7280", margin: 0 }}>
                {showBulkDeleteConfirm
                  ? `Are you sure you want to delete ${selectedUserIds.length} users? This action is permanent.`
                  : `Are you sure you want to delete ${userToDelete?.name}? This action is permanent.`}
              </p>
            </div>
            <div className="modal__footer">
              <button
                className="btn btn--secondary"
                onClick={() => {
                  setUserToDelete(null);
                  setShowBulkDeleteConfirm(false);
                }}
              >
                Cancel
              </button>
              <button
                className="btn btn--primary btn--danger"
                onClick={
                  showBulkDeleteConfirm
                    ? confirmBulkDelete
                    : handleConfirmDelete
                }
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
