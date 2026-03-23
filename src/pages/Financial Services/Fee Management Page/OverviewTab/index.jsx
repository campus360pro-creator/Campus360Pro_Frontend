import React from 'react';
import './style.scss';

const OverviewTab = () => {

  const students = [
  { id: 'RCP001', name: 'Alice Johnson', grade: 'Grade 10', totalFee: 5000, paid: 5000, balance: 0, status: 'paid', lastPayment: '2024-01-10' },
  { id: 'RCP002', name: 'Bob Smith', grade: 'Grade 9', totalFee: 4500, paid: 3000, balance: 1500, status: 'partial', lastPayment: '2024-01-20' },
  { id: 'RCP003', name: 'Carol White', grade: 'Grade 11', totalFee: 5500, paid: 0, balance: 5500, status: 'overdue', lastPayment: '-' },
  { id: 'RCP004', name: 'David Brown', grade: 'Grade 10', totalFee: 5000, paid: 2500, balance: 2500, status: 'partial', lastPayment: '2024-02-05' },
  { id: 'RCP005', name: 'Emma Davis', grade: 'Grade 12', totalFee: 6000, paid: 6000, balance: 0, status: 'paid', lastPayment: '2024-01-15' },
  { id: 'RCP006', name: 'Frank Wilson', grade: 'Grade 9', totalFee: 4500, paid: 0, balance: 4500, status: 'overdue', lastPayment: '-' },
];

const payments = [
  { id: 'TXN001', student: 'Alice Johnson', studentId: 'RCP001', fee: 'Tuition Fee', amount: 5000, method: 'online', date: '2024-01-10', status: 'paid', discount: 0 },
  { id: 'TXN002', student: 'Bob Smith', studentId: 'RCP002', fee: 'Tuition Fee', amount: 3000, method: 'cash', date: '2024-01-20', status: 'partial', discount: 500 },
  { id: 'TXN003', student: 'Emma Davis', studentId: 'RCP005', fee: 'Tuition Fee', amount: 6000, method: 'online', date: '2024-01-15', status: 'paid', discount: 0 },
  { id: 'TXN004', student: 'David Brown', studentId: 'RCP004', fee: 'Tuition Fee', amount: 2500, method: 'bank transfer', date: '2024-02-05', status: 'partial', discount: 0 },
];

  return (
    <div className="overview">
      <div className="overview__grid overview__grid--secondary">
        <div className="card">
          <h3 className="card__title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
              <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round"/>
              <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/>
            </svg>
            Recent Payments
          </h3>
          {payments.slice(0, 2).map(payment => (
            <div key={payment.id} className="payment-item">
              <div className="payment-item__info">
                <div className="payment-item__name">{payment.student}</div>
                <div className="payment-item__fee">{payment.fee}</div>
              </div>
              <div className="payment-item__details">
                <div className="payment-item__amount">${payment.amount}</div>
                <span className={`badge badge--${payment.status}`}>{payment.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 className="card__title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444">
              <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>
            Overdue Payments
          </h3>
          {students.filter(s => s.status === 'overdue').slice(0, 2).map(student => (
            <div key={student.id} className="payment-item">
              <div className="payment-item__info">
                <div className="payment-item__name">{student.name}</div>
                <div className="payment-item__fee">{student.grade}</div>
              </div>
              <div className="payment-item__details">
                <div className="payment-item__amount">${student.balance}</div>
                <span className="badge badge--overdue">overdue</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;