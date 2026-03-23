import React, { useMemo, useState } from 'react';
import './style.scss';
import Avatar from '../../../../components/Avatar';
import AdvanceRequestModal from '../../../../components/FinancilServicesComponents/SalaryManagementComponents/Modals/AdvanceRequest';

// Mock data - in a real app, this would come from an API or state management
const mockEmployees = [
  {
    id: "EMP001",
    name: "John Smith",
    initials: "JS"
  },
  {
    id: "EMP002",
    name: "Sarah Johnson",
    initials: "SJ"
  },
  {
    id: "EMP003",
    name: "Mike Davis",
    initials: "MD"
  },
];

const mockAdvanceRequests = [
  {
    employee: mockEmployees[0],
    amount: 15000,
    requestDate: "2024-11-15",
    approvedDate: "2024-11-16",
    reason: "Medical emergency",
    status: "approved",
  },
  {
    employee: mockEmployees[2],
    amount: 8000,
    requestDate: "2024-11-20",
    approvedDate: null,
    reason: "Personal expenses",
    status: "pending",
  },
];

const Advances = () => {
  const [showAdvanceRequest, setShowAdvanceRequest] = useState(false);
  const advanceRequests = mockAdvanceRequests;
  
  const handleApprove = (request) => {
    console.log("Approving advance request:", request);
    // In a real app, this would update the state or make an API call
  };

  const handleReject = (request) => {
    console.log("Rejecting advance request:", request);
    // In a real app, this would update the state or make an API call
  };
  const advanceRows = useMemo(
    () =>
      advanceRequests.map((request, idx) => {
        const {
          employee,
          amount,
          requestDate,
          approvedDate,
          reason,
          status
        } = request;
        const isApproved = status === 'approved';
        const name = employee?.name ?? '';

        return (
          <tr key={employee?.id ?? idx}>
            <td>
              <div className="advances__employee">
                <Avatar
                  className="advances__avatar"
                  name={name}
                  src={employee?.avatarUrl}
                  initials={employee?.initials}
                  size={40}
                  colorIndex={0}
                />
                <div className="advances__employee-info">
                  <span className="advances__employee-name">{name}</span>
                  <span className="advances__employee-id">{employee?.id}</span>
                </div>
              </div>
            </td>
            <td>₹{amount.toLocaleString()}</td>
            <td>{requestDate}</td>
            <td>{approvedDate || '—'}</td>
            <td className="advances__reason-cell">{reason}</td>
            <td>
              <span
                className={`advances__status-badge advances__status-badge--${isApproved ? 'approved' : 'pending'}`}
              >
                {isApproved ? 'Approved' : 'Pending'}
              </span>
            </td>
            <td>
              <div className="advances__actions">
                {isApproved ? (
                  <span className="advances__action-note">—</span>
                ) : (
                  <>
                    <button
                      type="button"
                      className="advances__action-btn advances__action-btn--approve"
                      onClick={() => handleApprove(request)}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="advances__action-btn advances__action-btn--reject"
                      onClick={() => handleReject(request)}
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </td>
          </tr>
        );
      }),
    [advanceRequests]
  );

  return (
    <div className="advances">
      <div className="advances__header">
        <div className="advances__header-content">
          <h2 className="advances__title">Advance Salary Requests</h2>
          <p className="advances__subtitle">Manage advance salary payments and requests</p>
        </div>
        <button className="advances__btn" onClick={() => setShowAdvanceRequest(true)}>
          <span className="advances__btn-icon">+</span>
          Request Advance
        </button>
      </div>

      <div className="advances__table-container">
        <div className="advances__table-wrapper">
          <table className="advances__table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Amount</th>
                <th>Request Date</th>
                <th>Approved Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th className="advances__actions-column">Actions</th>
              </tr>
            </thead>
            <tbody>
              {advanceRows.length > 0 ? (
                advanceRows
              ) : (
                <tr>
                  <td className="advances__empty" colSpan={7}>
                    No advance requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdvanceRequestModal
        isOpen={showAdvanceRequest}
        onClose={() => setShowAdvanceRequest(false)}
        employees={mockEmployees}
      />
    </div>
  );
};

export default Advances;