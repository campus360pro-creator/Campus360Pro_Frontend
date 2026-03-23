import React, { useState } from 'react';
import AdministrationTable from '../../../components/EmployeesComponents/AdministrationComponents/AdministrationTable';
import IndividualDetailsModal from '../../../components/EmployeesComponents/AdministrationComponents/IndividualDetailsModal';
import administrationData from '../../../data/administrationData.json';
import './style.scss';

export default function Administration() {
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectStaff = (staff) => {
    setSelectedStaff(staff);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStaff(null);
  };

  return (
    <div className="administration-page">
      <div className="administration-page__header">
        <h2 className="administration-page__title">Administration Staff</h2>
        <p className="administration-page__subtitle">Direct administrative staff management</p>
      </div>

      <AdministrationTable 
        staff={administrationData.staff} 
        onSelectStaff={handleSelectStaff}
      />

      <IndividualDetailsModal
        open={isModalOpen}
        staff={selectedStaff}
        onClose={handleCloseModal}
      />
    </div>
  );
}
