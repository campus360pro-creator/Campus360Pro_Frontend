import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import CustomInput from '../../../../components/Form(MUI)/CustomInput';
import CustomListInput from '../../../../components/Form(MUI)/CustomListInput(Select)';
import Button from '../../../../components/Form(MUI)/Button';
import CustomTable from '../../../../components/Table';
import './style.scss';

const GRADE_OPTIONS = [
  { value: "", label: "All Grades" },
  { value: "Grade 9", label: "Grade 9" },
  { value: "Grade 10", label: "Grade 10" },
  { value: "Grade 11", label: "Grade 11" },
  { value: "Grade 12", label: "Grade 12" },
];

const SECTION_OPTIONS = [
  { value: "", label: "All Sections" },
  { value: "A", label: "Section A" },
  { value: "B", label: "Section B" },
  { value: "C", label: "Section C" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All Status" },
  { value: "paid", label: "Paid" },
  { value: "partial", label: "Partial" },
  { value: "overdue", label: "Overdue" },
];

const StudentsTab = ({ onViewStudent }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const handleSearch = () => {
    // Search functionality will be implemented here
    console.log("Searching with:", { searchQuery, selectedGrade, selectedSection, selectedStatus });
  };

  const columns = useMemo(() => [
    {
      key: 'id',
      header: 'Student ID',
      align: 'left'
    },
    {
      key: 'name',
      header: 'Name',
      align: 'left'
    },
    {
      key: 'grade',
      header: 'Grade',
      align: 'left'
    },
    {
      key: 'totalFee',
      header: 'Total Fee',
      align: 'right',
      render: (row) => `$${Number(row.totalFee || 0).toLocaleString()}`
    },
    {
      key: 'paid',
      header: 'Paid',
      align: 'right',
      render: (row) => `$${Number(row.paid || 0).toLocaleString()}`
    },
    {
      key: 'balance',
      header: 'Balance',
      align: 'right',
      render: (row) => `$${Number(row.balance || 0).toLocaleString()}`
    },
    {
      key: 'totalDiscount',
      header: 'Total Discount',
      align: 'right',
      render: (row) => `$${Number(row.totalDiscount || 0).toLocaleString()}`
    },
    {
      key: 'status',
      header: 'Status',
      type: 'status',
      align: 'left'
    },
    {
      key: 'lastPayment',
      header: 'Last Payment',
      align: 'left'
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'left',
      render: (row) => (
        <div className="custom-table__actions">
          <Button
            variant="filled"
            color="primary"
            size="small"
            onClick={() => onViewStudent && onViewStudent(row)}
          >
            View
          </Button>
          <Button
            variant="outlined"
            color="primary"
            size="small"
            aria-label={`Edit ${row.name}`}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="primary"
            size="small"
            aria-label={`Pay for ${row.name}`}
          >
            Pay Now
          </Button>
        </div>
      )
    }
  ], [onViewStudent]);

  const students = [
  { id: 'RCP001', name: 'Alice Johnson', grade: 'Grade 10', totalFee: 5000, paid: 5000, balance: 0, totalDiscount: 200, status: 'paid', lastPayment: '2024-01-10' },
  { id: 'RCP002', name: 'Bob Smith', grade: 'Grade 9', totalFee: 4500, paid: 3000, balance: 1500, totalDiscount: 150, status: 'partial', lastPayment: '2024-01-20' },
  { id: 'RCP003', name: 'Carol White', grade: 'Grade 11', totalFee: 5500, paid: 0, balance: 5500, totalDiscount: 0, status: 'overdue', lastPayment: '-' },
  { id: 'RCP004', name: 'David Brown', grade: 'Grade 10', totalFee: 5000, paid: 2500, balance: 2500, totalDiscount: 300, status: 'partial', lastPayment: '2024-02-05' },
  { id: 'RCP005', name: 'Emma Davis', grade: 'Grade 12', totalFee: 6000, paid: 6000, balance: 0, totalDiscount: 500, status: 'paid', lastPayment: '2024-01-15' },
  { id: 'RCP006', name: 'Frank Wilson', grade: 'Grade 9', totalFee: 4500, paid: 0, balance: 4500, totalDiscount: 0, status: 'overdue', lastPayment: '-' },
];


  return (
    <div className="students">
      <div className="students__header">
        <h2 className="students__title">Student Fee Records</h2>
        <div className="students__filters">
          <CustomInput
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChange={setSearchQuery}
            className="students__search-input"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
          />
          <CustomListInput
            type="select"
            value={selectedGrade}
            onChange={setSelectedGrade}
            options={GRADE_OPTIONS}
            singleSelect={true}
            className="students__grade-select"
          />
          <CustomListInput
            type="select"
            value={selectedSection}
            onChange={setSelectedSection}
            options={SECTION_OPTIONS}
            singleSelect={true}
            className="students__section-select"
          />
          <CustomListInput
            type="select"
            value={selectedStatus}
            onChange={setSelectedStatus}
            options={STATUS_OPTIONS}
            singleSelect={true}
            className="students__status-select"
          />
          <Button
            variant="filled"
            color="primary"
            onClick={handleSearch}
            startIcon={<Search size={18} />}
            className="students__search-btn"
          >
            Search
          </Button>
        </div>
      </div>

      <CustomTable
        columns={columns}
        data={students}
        className="students__table"
        emptyMessage="No students found."
      />
    </div>
  );
};

export default StudentsTab;