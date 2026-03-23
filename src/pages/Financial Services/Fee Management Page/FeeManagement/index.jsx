import React from "react";
import { Outlet } from "react-router-dom";
import { DollarSign, Users, Clock8, AlertTriangle } from "lucide-react";
import FinancialStatCard from "../../../../components/FinancilServicesComponents/FeeManagementComponents/FinancialStatCards";
import TabBar from "../../../../components/TabBar";
import RecordPaymentModal from "../../../../components/FinancilServicesComponents/FeeManagementComponents/RecordPaymentModal";
import "./style.scss";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const TERMS = ["Term 1", "Term 2", "Term 3"];

const STUDENTS = [
  { id: "1", name: "Alice Johnson" },
  { id: "2", name: "Bob Smith" },
];

export default function FeeManagement() {
  const [openModal, setOpenModal] = React.useState(false);
  const [month, setMonth] = React.useState("January");
  const [term, setTerm] = React.useState("Term 1");
  const [week, setWeek] = React.useState("This week");

  const leftCardData = [
    {
      icon: DollarSign,
      title: "Total Revenue",
      value: "$125,430",
      statusText: "+12% from last month",
      periodType: "month",
      periodOptions: MONTHS,
      selectedPeriod: month,
      onChangePeriod: setMonth,
      accent: "#45d664ff"
    },
    {
      icon: Users,
      title: "Active Students",
      value: "1,234",
      statusText: "+5% this term",
      periodType: "term",
      periodOptions: TERMS,
      selectedPeriod: term,
      onChangePeriod: setTerm,
      accent: "#6c45d6ff"
    },
  ];

  const rightCardData = [
    {
      icon: Clock8,
      title: "Pending Payments",
      value: "89",
      statusText: "Due this week",
      periodType: "week",
      periodOptions: ["This week", "Next week"],
      selectedPeriod: week,
      onChangePeriod: setWeek,
      accent: "#cdd645ff"
    },
    {
      icon: AlertTriangle,
      title: "Overdue",
      value: "23",
      statusText: "Needs attention",
      periodType: "month",
      periodOptions: MONTHS,
      selectedPeriod: month,
      onChangePeriod: setMonth,
    },
  ];

  const handleRecordSubmit = (payload) => {
    console.log("record payment", payload);
    setOpenModal(false);
  };

  return (
    <div className="fee-management">
      <div className="fee-management__header">
        <h1 className="fee-management__title">Fee Management</h1>
        <div className="fee-management__actions">
          <button
            className="fee-management__btn-record"
            onClick={() => setOpenModal(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5V19M5 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Record Payment
          </button>
        </div>
      </div>

      <div className="fee-management__grid">
        {[...leftCardData, ...rightCardData].map((c, idx) => (
          <FinancialStatCard key={idx} {...c} />
        ))}
      </div>

      {/* Tabs */}
      <div className="fee-management__tabs">
        <TabBar />
      </div>

      {/* Tab Content — now routed */}
      <div className="tab-content">
        <Outlet />
      </div>

      <RecordPaymentModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        students={STUDENTS}
        feeTypes={["Tuition Fee", "Transport", "Library"]}
        methods={["Cash", "Online", "Card"]}
        onSubmit={handleRecordSubmit}
      />
    </div>
  );
}


// before outlet
// import React from "react";
// import { DollarSign, Users, Clock8, AlertTriangle } from "lucide-react";
// import FinancialStatCard from "../../../../components/FinancilServicesComponents/FeeManagementComponents/FinancialStatCards";
// import TabBar from "../../../../components/TabBar";
// import OverviewTab from "../OverviewTab"
// import PaymentsTab from "../PaymentsTab"
// import ReportsTab from "../FeeReportsTab"
// import StudentsTab from "../StudentsTab"
// import RecordPaymentModal from "../../../../components/FinancilServicesComponents/FeeManagementComponents/RecordPaymentModal";
// import "./style.scss";

// const MONTHS = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ];
// const TERMS = ["Term 1", "Term 2", "Term 3"];

// const STUDENTS = [
//   { id: "1", name: "Alice Johnson" },
//   { id: "2", name: "Bob Smith" },
// ];

// export default function FeeManagement() {
//   const [activeTab, setActiveTab] = React.useState("overview");
//   const [openModal, setOpenModal] = React.useState(false);
//   const [month, setMonth] = React.useState("January");
//   const [term, setTerm] = React.useState("Term 1");
//   const [week, setWeek] = React.useState("This week");


//   const leftCardData = [
//     {
//       icon: DollarSign,
//       title: "Total Revenue",
//       value: "$125,430",
//       statusText: "+12% from last month",
//       periodType: "month",
//       periodOptions: MONTHS,
//       selectedPeriod: month,
//       onChangePeriod: setMonth,
//       accent: "#45d664ff"
//     },
//     {
//       icon: Users,
//       title: "Active Students",
//       value: "1,234",
//       statusText: "+5% this term",
//       periodType: "term",
//       periodOptions: TERMS,
//       selectedPeriod: term,
//       onChangePeriod: setTerm,
//       accent: "#6c45d6ff"
//     },
//   ];

//   const rightCardData = [
//     {
//       icon: Clock8,
//       title: "Pending Payments",
//       value: "89",
//       statusText: "Due this week",
//       periodType: "week",
//       periodOptions: ["This week", "Next week"],
//       selectedPeriod: week,
//       onChangePeriod: setWeek,
//       accent: "#cdd645ff"
//     },
//     {
//       icon: AlertTriangle,
//       title: "Overdue",
//       value: "23",
//       statusText: "Needs attention",
//       periodType: "month",
//       periodOptions: MONTHS,
//       selectedPeriod: month,
//       onChangePeriod: setMonth,
//     },
//   ];

//   const mockStudents = [
//   { id: 'RCP001', name: 'Alice Johnson', grade: 'Grade 10', totalFee: 5000, paid: 5000, balance: 0, status: 'paid', lastPayment: '2024-01-10' },
//   { id: 'RCP002', name: 'Bob Smith', grade: 'Grade 9', totalFee: 4500, paid: 3000, balance: 1500, status: 'partial', lastPayment: '2024-01-20' },
//   { id: 'RCP003', name: 'Carol White', grade: 'Grade 11', totalFee: 5500, paid: 0, balance: 5500, status: 'overdue', lastPayment: '-' },
//   { id: 'RCP004', name: 'David Brown', grade: 'Grade 10', totalFee: 5000, paid: 2500, balance: 2500, status: 'partial', lastPayment: '2024-02-05' },
//   { id: 'RCP005', name: 'Emma Davis', grade: 'Grade 12', totalFee: 6000, paid: 6000, balance: 0, status: 'paid', lastPayment: '2024-01-15' },
//   { id: 'RCP006', name: 'Frank Wilson', grade: 'Grade 9', totalFee: 4500, paid: 0, balance: 4500, status: 'overdue', lastPayment: '-' },
// ];

// const mockPayments = [
//   { id: 'TXN001', student: 'Alice Johnson', studentId: 'RCP001', fee: 'Tuition Fee', amount: 5000, method: 'online', date: '2024-01-10', status: 'paid', discount: 0 },
//   { id: 'TXN002', student: 'Bob Smith', studentId: 'RCP002', fee: 'Tuition Fee', amount: 3000, method: 'cash', date: '2024-01-20', status: 'partial', discount: 500 },
//   { id: 'TXN003', student: 'Emma Davis', studentId: 'RCP005', fee: 'Tuition Fee', amount: 6000, method: 'online', date: '2024-01-15', status: 'paid', discount: 0 },
//   { id: 'TXN004', student: 'David Brown', studentId: 'RCP004', fee: 'Tuition Fee', amount: 2500, method: 'bank transfer', date: '2024-02-05', status: 'partial', discount: 0 },
// ];

//   const handleRecordSubmit = (payload) => {
//     // mock submit
//     console.log("record payment", payload);
//     setOpenModal(false);
//   };
//   const handleTabChange = (tabId) => {
//     setActiveTab(tabId);
//   };

//   return (
//     <div className="fee-management">
//       <div className="fee-management__header">
//         <h1 className="fee-management__title">Fee Management</h1>
//         <div className="fee-management__actions">
//           {/* <button className="fee-management__btn-record" onClick={() => setOpenModal(true)}>
//             Record Payment
//           </button> */}
//           <button
//             className="fee-management__btn-record"
//             onClick={() => setOpenModal(true)}
//           >
//             <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
//               <path
//                 d="M12 5V19M5 12H19"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//               />
//             </svg>
//             Record Payment
//           </button>
//         </div>
//       </div>

//       <div className="fee-management__grid">
//         {[...leftCardData, ...rightCardData].map((c, idx) => (
//           <FinancialStatCard key={idx} {...c} />
//         ))}
//       </div>

//       <div className="fee-management__tabs">
//         <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
//       </div>
//       {/* Tab Content */}
//       <div className="tab-content">
//         {activeTab === 'overview' && <OverviewTab students={mockStudents} payments={mockPayments} />}
//         {activeTab === 'students' && <StudentsTab students={mockStudents} />}
//         {activeTab === 'payments' && <PaymentsTab payments={mockPayments} />}
//         {activeTab === 'reports' && <ReportsTab />}
//       </div>

//       <RecordPaymentModal
//         open={openModal}
//         onClose={() => setOpenModal(false)}
//         students={STUDENTS}
//         feeTypes={["Tuition Fee", "Transport", "Library"]}
//         methods={["Cash", "Online", "Card"]}
//         onSubmit={handleRecordSubmit}
//       />
//     </div>
//   );
// }
