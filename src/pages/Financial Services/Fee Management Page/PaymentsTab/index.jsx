import React, { useMemo } from "react";
import "./style.scss";
import CustomTable from '../../../../components/Table';

const PaymentsTab = () => {
  const columns = useMemo(() => [
    {
      key: 'checkbox',
      header: (
        <input type="checkbox" />
      ),
      align: 'left',
      render: () => (
        <input type="checkbox" />
      )
    },
    {
      key: 'student',
      header: 'Student',
      align: 'left',
      render: (row) => (
        <div>
          <div>{row.student}</div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>{row.studentId}</div>
        </div>
      )
    },
    {
      key: 'fee',
      header: 'Fee Type',
      align: 'left',
      render: (row) => (
        <div>
          <div>{row.fee}</div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>{row.method}</div>
        </div>
      )
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (row) => (
        <div>
          <div>${Number(row.amount || 0).toLocaleString()}</div>
          {row.discount > 0 && (
            <div style={{ fontSize: '12px', color: '#059669' }}>
              -${row.discount} discount
            </div>
          )}
        </div>
      )
    },
    {
      key: 'date',
      header: 'Date',
      align: 'left'
    },
    {
      key: 'status',
      header: 'Status',
      type: 'status',
      align: 'left'
    },
    {
      key: 'id',
      header: 'Transaction ID',
      align: 'left'
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'left',
      render: () => (
        <div className="custom-table__actions">
          <button className="btn-icon" title="Receipt">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="2" />
              <polyline points="14,2 14,8 20,8" strokeWidth="2" />
            </svg>
          </button>
          <button className="btn-icon" title="View">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeWidth="2" />
              <circle cx="12" cy="12" r="3" strokeWidth="2" />
            </svg>
          </button>
          <button className="btn-icon" title="Edit">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeWidth="2" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeWidth="2" />
            </svg>
          </button>
        </div>
      )
    }
  ], []);

const payments = [
  { id: 'TXN001', student: 'Alice Johnson', studentId: 'RCP001', fee: 'Tuition Fee', amount: 5000, method: 'online', date: '2024-01-10', status: 'paid', discount: 0 },
  { id: 'TXN002', student: 'Bob Smith', studentId: 'RCP002', fee: 'Tuition Fee', amount: 3000, method: 'cash', date: '2024-01-20', status: 'partial', discount: 500 },
  { id: 'TXN003', student: 'Emma Davis', studentId: 'RCP005', fee: 'Tuition Fee', amount: 6000, method: 'online', date: '2024-01-15', status: 'paid', discount: 0 },
  { id: 'TXN004', student: 'David Brown', studentId: 'RCP004', fee: 'Tuition Fee', amount: 2500, method: 'bank transfer', date: '2024-02-05', status: 'partial', discount: 0 },
];
  return (
    <div className="payments">
      <div className="payments__header">
        <div>
          <h2 className="payments__title">Payment History</h2>
          <p className="payments__subtitle">
            Complete record of all fee payments
          </p>
        </div>
        <div className="payments__actions">
          <button className="btn btn--secondary">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Bulk Process (0)
          </button>
          <button className="btn btn--secondary">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export
          </button>
        </div>
        {/* <div className="payments__actions">
          <button className="btn btn--secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3z" strokeWidth="2"/>
            </svg>
            Bulk Process (0)
          </button>
          <button className="btn btn--secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Export
          </button>
        </div> */}
      </div>

      <CustomTable
        columns={columns}
        data={payments}
        className="payments__table"
        emptyMessage="No payments found."
      />
    </div>
  );
};

export default PaymentsTab;
