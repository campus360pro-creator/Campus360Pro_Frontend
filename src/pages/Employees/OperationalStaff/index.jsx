import React, { useState, useMemo } from 'react';
import { Users, Shield, Truck, BookOpen, Beaker, Calendar, ChevronRight, Search, Plus, X, Edit, ArrowLeft, Phone, Briefcase, Building } from 'lucide-react';
import CustomTable from '../../../components/Table';
import CustomInput from '../../../components/Form(MUI)/CustomInput';
import CustomListInput from '../../../components/Form(MUI)/CustomListInput(Select)';
import './style.scss';

const OperationalStaff = () => {
  const [currentStep, setCurrentStep] = useState('categories');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [employmentFilter, setEmploymentFilter] = useState('all');
  const [shiftFilter, setShiftFilter] = useState('all');
  
  // Form state for adding new staff
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    employmentType: 'Permanent',
    shift: 'Morning',
    phone: '',
    emergencyContact: '',
    address: '',
    assignedArea: '',
    supervisor: '',
    joiningDate: '',
    status: 'Active'
  });

  // Form errors state
  const [formErrors, setFormErrors] = useState({});

  // STEP 1 DATA: Categories
  const categories = [
    {
      id: 'support-housekeeping',
      title: 'Support & Housekeeping',
      icon: Users,
      count: 12,
      color: '#10B981'
    },
    {
      id: 'security-safety',
      title: 'Security & Safety',
      icon: Shield,
      count: 8,
      color: '#F59E0B'
    },
    {
      id: 'transport',
      title: 'Transport',
      icon: Truck,
      count: 6,
      color: '#3B82F6'
    },
    {
      id: 'library-support',
      title: 'Library Support',
      icon: BookOpen,
      count: 4,
      color: '#8B5CF6'
    },
    {
      id: 'lab-support',
      title: 'Lab Support',
      icon: Beaker,
      count: 5,
      color: '#EC4899'
    },
    {
      id: 'ground-event',
      title: 'Ground & Event Support',
      icon: Calendar,
      count: 7,
      color: '#14B8A6'
    }
  ];

  // STEP 2 DATA: Staff lists by category
  const staffByCategory = {
    'transport': [
      { id: 1, name: 'Rajesh Kumar', role: 'Driver', department: 'Transport', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '15 Jan 2020', phone: '+91 98765 43210', emergencyContact: '+91 98765 43211', address: 'H.No 12-3-45, Madhapur, Hyderabad, Telangana - 500081', assignedArea: 'Route 3 - Gachibowli to School', supervisor: 'Ramesh Reddy' },
      { id: 2, name: 'Suresh Babu', role: 'Driver', department: 'Transport', employmentType: 'Contract', shift: 'Evening', status: 'Active', joiningDate: '22 Mar 2021', phone: '+91 98765 43212', emergencyContact: '+91 98765 43213', address: 'H.No 8-2-120, Banjara Hills, Hyderabad, Telangana - 500034', assignedArea: 'Route 1 - Jubilee Hills to School', supervisor: 'Ramesh Reddy' },
      { id: 3, name: 'Venkat Rao', role: 'Bus Attendant', department: 'Transport', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '10 Jul 2019', phone: '+91 98765 43214', emergencyContact: '+91 98765 43215', address: 'H.No 5-9-88, Kondapur, Hyderabad, Telangana - 500084', assignedArea: 'Route 3 - Gachibowli to School', supervisor: 'Ramesh Reddy' },
      { id: 4, name: 'Mahesh Singh', role: 'Driver', department: 'Transport', employmentType: 'Daily Wage', shift: 'Morning', status: 'Active', joiningDate: '05 Sep 2022', phone: '+91 98765 43216', emergencyContact: '+91 98765 43217', address: null, assignedArea: 'Route 2 - Miyapur to School', supervisor: 'Ramesh Reddy' },
      { id: 5, name: 'Ramesh Reddy', role: 'Transport Supervisor', department: 'Transport', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '01 Apr 2018', phone: '+91 98765 43218', emergencyContact: '+91 98765 43219', address: 'H.No 15-7-203, Ameerpet, Hyderabad, Telangana - 500016', assignedArea: 'All Routes - Transport Department', supervisor: 'N/A' },
      { id: 6, name: 'Krishna Murthy', role: 'Bus Attendant', department: 'Transport', employmentType: 'Contract', shift: 'Evening', status: 'Inactive', joiningDate: '12 Nov 2020', phone: '+91 98765 43220', emergencyContact: '+91 98765 43221', address: 'H.No 22-1-67, Begumpet, Hyderabad, Telangana - 500003', assignedArea: 'Route 1 - Jubilee Hills to School', supervisor: 'Ramesh Reddy' }
    ],
    'support-housekeeping': [
      { id: 7, name: 'Lakshmi Devi', role: 'Housekeeping Staff', department: 'Support & Housekeeping', employmentType: 'Outsourced', shift: 'Morning', status: 'Active', joiningDate: '20 Mar 2021', phone: '+91 98765 43222', emergencyContact: '+91 98765 43223', address: 'H.No 5-8-123, Kukatpally, Hyderabad, Telangana - 500072', assignedArea: 'Building A - Ground Floor', supervisor: 'Saritha Rani' },
      { id: 8, name: 'Saritha Rani', role: 'Housekeeping Supervisor', department: 'Support & Housekeeping', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '15 Jan 2019', phone: '+91 98765 43224', emergencyContact: '+91 98765 43225', address: 'H.No 9-3-45, Miyapur, Hyderabad, Telangana - 500049', assignedArea: 'All Buildings - Housekeeping Department', supervisor: 'N/A' }
    ],
    'security-safety': [
      { id: 9, name: 'Prakash Kumar', role: 'Security Guard', department: 'Security & Safety', employmentType: 'Contract', shift: 'Night', status: 'Active', joiningDate: '10 Aug 2019', phone: '+91 98765 43226', emergencyContact: '+91 98765 43227', address: null, assignedArea: 'Main Gate', supervisor: 'Ravi Shankar' },
      { id: 10, name: 'Ravi Shankar', role: 'Security Supervisor', department: 'Security & Safety', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '01 Jun 2017', phone: '+91 98765 43228', emergencyContact: '+91 98765 43229', address: 'H.No 18-4-90, SR Nagar, Hyderabad, Telangana - 500038', assignedArea: 'Security Department - All Gates', supervisor: 'N/A' }
    ],
    'library-support': [
      { id: 11, name: 'Anitha Reddy', role: 'Library Assistant', department: 'Library Support', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '15 Aug 2020', phone: '+91 98765 43230', emergencyContact: '+91 98765 43231', address: 'H.No 12-5-78, Secunderabad, Telangana - 500003', assignedArea: 'Main Library', supervisor: 'Priya Sharma' },
      { id: 12, name: 'Priya Sharma', role: 'Library Coordinator', department: 'Library Support', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '10 Apr 2018', phone: '+91 98765 43232', emergencyContact: '+91 98765 43233', address: 'H.No 7-2-99, Somajiguda, Hyderabad, Telangana - 500082', assignedArea: 'Library Department', supervisor: 'N/A' }
    ],
    'lab-support': [
      { id: 13, name: 'Mohan Rao', role: 'Lab Assistant', department: 'Lab Support', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '01 Jul 2019', phone: '+91 98765 43234', emergencyContact: '+91 98765 43235', address: 'H.No 10-3-56, Masab Tank, Hyderabad, Telangana - 500028', assignedArea: 'Chemistry Lab', supervisor: 'Srinivas Kumar' },
      { id: 14, name: 'Srinivas Kumar', role: 'Lab Technician', department: 'Lab Support', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '15 Mar 2017', phone: '+91 98765 43236', emergencyContact: '+91 98765 43237', address: 'H.No 14-8-120, Punjagutta, Hyderabad, Telangana - 500082', assignedArea: 'All Labs', supervisor: 'N/A' }
    ],
    'ground-event': [
      { id: 15, name: 'Naresh Babu', role: 'Groundskeeper', department: 'Ground & Event Support', employmentType: 'Contract', shift: 'Morning', status: 'Active', joiningDate: '20 Jun 2020', phone: '+91 98765 43238', emergencyContact: '+91 98765 43239', address: 'H.No 6-1-88, Erragadda, Hyderabad, Telangana - 500018', assignedArea: 'Main Playground', supervisor: 'Vijay Kumar' },
      { id: 16, name: 'Vijay Kumar', role: 'Event Coordinator', department: 'Ground & Event Support', employmentType: 'Permanent', shift: 'Morning', status: 'Active', joiningDate: '05 Jan 2019', phone: '+91 98765 43240', emergencyContact: '+91 98765 43241', address: 'H.No 19-2-45, Lakdikapool, Hyderabad, Telangana - 500004', assignedArea: 'Events & Grounds Department', supervisor: 'N/A' }
    ]
  };

  // HANDLERS
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentStep('staffTable');
    setSearchTerm('');
    setEmploymentFilter('all');
    setShiftFilter('all');
  };

  const handleBackToCategories = () => {
    setCurrentStep('categories');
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
    setIsAddStaffOpen(true);
    // Reset form data
    setFormData({
      name: '',
      role: '',
      employmentType: 'Permanent',
      shift: 'Morning',
      phone: '',
      emergencyContact: '',
      address: '',
      assignedArea: '',
      supervisor: '',
      joiningDate: '',
      status: 'Active'
    });
    // Reset errors
    setFormErrors({});
  };

  const handleCloseAddStaff = () => {
    setIsAddStaffOpen(false);
  };

  const validateField = (field, value) => {
    let error = '';

    switch (field) {
      case 'name':
        if (!value || value.trim() === '') {
          error = 'This field is required';
        }
        break;
      case 'role':
        if (!value || value.trim() === '') {
          error = 'This field is required';
        }
        break;
      case 'phone':
        if (!value || value.trim() === '') {
          error = 'This field is required';
        } else {
          // Remove spaces, dashes, and country code for validation
          const digitsOnly = value.replace(/[\s\-+()]/g, '');
          if (digitsOnly.length !== 10) {
            error = 'Phone number must be 10 digits';
          }
        }
        break;
      case 'emergencyContact':
        if (!value || value.trim() === '') {
          error = 'This field is required';
        } else {
          // Remove spaces, dashes, and country code for validation
          const digitsOnly = value.replace(/[\s\-+()]/g, '');
          if (digitsOnly.length !== 10) {
            error = 'Phone number must be 10 digits';
          }
        }
        break;
      case 'assignedArea':
        if (!value || value.trim() === '') {
          error = 'This field is required';
        }
        break;
      case 'joiningDate':
        if (!value || value.trim() === '') {
          error = 'This field is required';
        }
        break;
      default:
        break;
    }

    return error;
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing (only validate on submit)
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    const requiredFields = ['name', 'role', 'phone', 'emergencyContact', 'assignedArea', 'joiningDate'];
    
    requiredFields.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        errors[field] = error;
      }
    });

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitStaff = (e) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      return; // Don't submit if validation fails
    }

    // Here you would typically send the data to an API
    // For now, we'll just log it and close the dialog
    console.log('New staff data:', {
      ...formData,
      department: selectedCategory?.title || '',
      id: Date.now() // Temporary ID
    });
    
    // TODO: Add the new staff to staffByCategory
    // This would require updating the state management
    
    handleCloseAddStaff();
    // Optionally show a success message
  };

  const getFilteredStaff = () => {
    if (!selectedCategory) return [];
    
    let staff = staffByCategory[selectedCategory.id] || [];
    
    if (searchTerm) {
      staff = staff.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.role.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (employmentFilter !== 'all') {
      staff = staff.filter(s => s.employmentType === employmentFilter);
    }
    
    if (shiftFilter !== 'all') {
      staff = staff.filter(s => s.shift === shiftFilter);
    }
    
    return staff;
  };

  const getEmploymentBadgeClass = (type) => {
    switch(type) {
      case 'Permanent': return 'badgePermanent';
      case 'Contract': return 'badgeContract';
      case 'Daily Wage': return 'badgeDaily';
      case 'Outsourced': return 'badgeOutsourced';
      default: return 'badgePermanent';
    }
  };

  const columns = useMemo(() => [
    {
      key: 'name',
      header: 'Name',
      align: 'left',
      cellClassName: 'nameTd'
    },
    {
      key: 'role',
      header: 'Role',
      align: 'left'
    },
    {
      key: 'department',
      header: 'Department',
      align: 'left'
    },
    {
      key: 'status',
      header: 'Status',
      align: 'left',
      render: (row) => (
        <span className={`status ${row.status === 'Active' ? 'statusActive' : 'statusInactive'}`}>
          {row.status}
        </span>
      )
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'left',
      render: (row) => (
        <button 
          className="viewBtn"
          onClick={() => handleViewStaff(row)}
        >
          View Details
        </button>
      )
    }
  ], []);

  return (
    <div className="container">
      <div className="contentWrapper">
      {/* STEP 1: CATEGORY CARDS */}
      {currentStep === 'categories' && (
        <>
          <div className="header">
            <div className="title">Operational Staff</div>
            <p className="subtitle">Manage operational staff across different categories</p>
          </div>

          <div className="grid">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={category.id} 
                  className="card"
                  onClick={() => handleCategoryClick(category)}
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

      {/* STEP 2: STAFF TABLE */}
      {currentStep === 'staffTable' && selectedCategory && (
        <>
          <div className="tableHeader">
            <button className="backBtn" onClick={handleBackToCategories}>
              <ArrowLeft size={16} />
              Back to Categories
            </button>
            <div className="headerTop">
              <div>
                <div className="title">{selectedCategory.title}</div>
                <p className="subtitle">
                  Manage {selectedCategory.title.toLowerCase()} and their assignments
                </p>
              </div>
              <button className="btnPrimary" onClick={handleOpenAddStaff}>
                <Plus size={18} />
                Add Staff
              </button>
            </div>
          </div>

          <div className="filters">
            <CustomInput
              placeholder="Search by name or role..."
              value={searchTerm}
              onChange={(value) => setSearchTerm(value)}
              startIcon={<Search size={18} />}
              className="searchBox"
            />
            <CustomListInput
              type="select"
              singleSelect={true}
              value={employmentFilter}
              onChange={(value) => setEmploymentFilter(value)}
              options={[
                { value: 'all', label: 'All Employment Types' },
                { value: 'Permanent', label: 'Permanent' },
                { value: 'Contract', label: 'Contract' },
                { value: 'Daily Wage', label: 'Daily Wage' },
                { value: 'Outsourced', label: 'Outsourced' }
              ]}
              className="select"
            />
            <CustomListInput
              type="select"
              singleSelect={true}
              value={shiftFilter}
              onChange={(value) => setShiftFilter(value)}
              options={[
                { value: 'all', label: 'All Shifts' },
                { value: 'Morning', label: 'Morning' },
                { value: 'Evening', label: 'Evening' },
                { value: 'Night', label: 'Night' }
              ]}
              className="select"
            />
          </div>

          <div className="tableWrapper">
            <CustomTable
              columns={columns}
              data={getFilteredStaff()}
              className="table"
              emptyMessage="No staff found matching your criteria"
            />
          </div>
        </>
      )}
      </div>

      {/* STEP 3: STAFF DETAILS DIALOG */}
      {isDrawerOpen && selectedStaff && (
        <div className="modal" onClick={handleCloseDrawer}>
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={handleCloseDrawer}>
              <X size={20} />
            </button>
            
            <div className="modalHeader">
              <div className="modalHeaderInfo">
                <h2 className="modalName">{selectedStaff.name}</h2>
                <p className="modalRole">{selectedStaff.role}</p>
                <span className={`status ${selectedStaff.status === 'Active' ? 'statusActive' : 'statusInactive'}`}>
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
                    <span className={`badge ${getEmploymentBadgeClass(selectedStaff.employmentType)}`}>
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
                    <span className="infoValue">{selectedStaff.emergencyContact}</span>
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
              <button className="btnFooterPrimary">
                <Edit size={18} />
                Edit Staff
              </button>
              <button className="btnSecondary" onClick={handleCloseDrawer}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD STAFF DIALOG */}
      {isAddStaffOpen && (
        <div className="modal" onClick={handleCloseAddStaff}>
          <div className="modalContent addStaffModal" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={handleCloseAddStaff}>
              <X size={20} />
            </button>
            
            <div className="modalHeader">
              <div className="modalHeaderInfo">
                <h2 className="modalName">Add New Staff</h2>
                <p className="modalRole">{selectedCategory?.title || 'Operational Staff'}</p>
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
                      <label className="formLabel">Full Name <span className="required-asterisk">*</span></label>
                      <CustomInput
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={(value) => handleFormChange('name', value)}
                        error={formErrors.name}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">Role <span className="required-asterisk">*</span></label>
                      <CustomInput
                        placeholder="e.g., Driver, Security Guard"
                        value={formData.role}
                        onChange={(value) => handleFormChange('role', value)}
                        error={formErrors.role}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">Employment Type <span className="required-asterisk">*</span></label>
                      <CustomListInput
                        type="select"
                        singleSelect={true}
                        value={formData.employmentType}
                        onChange={(value) => handleFormChange('employmentType', value)}
                        options={[
                          { value: 'Permanent', label: 'Permanent' },
                          { value: 'Contract', label: 'Contract' },
                          { value: 'Daily Wage', label: 'Daily Wage' },
                          { value: 'Outsourced', label: 'Outsourced' }
                        ]}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">Shift <span className="required-asterisk">*</span></label>
                      <CustomListInput
                        type="select"
                        singleSelect={true}
                        value={formData.shift}
                        onChange={(value) => handleFormChange('shift', value)}
                        options={[
                          { value: 'Morning', label: 'Morning' },
                          { value: 'Evening', label: 'Evening' },
                          { value: 'Night', label: 'Night' }
                        ]}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">Joining Date <span className="required-asterisk">*</span></label>
                      <CustomInput
                        type="date"
                        value={formData.joiningDate}
                        onChange={(value) => handleFormChange('joiningDate', value)}
                        error={formErrors.joiningDate}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">Status <span className="required-asterisk">*</span></label>
                      <CustomListInput
                        type="select"
                        singleSelect={true}
                        value={formData.status}
                        onChange={(value) => handleFormChange('status', value)}
                        options={[
                          { value: 'Active', label: 'Active' },
                          { value: 'Inactive', label: 'Inactive' }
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
                      <label className="formLabel">Phone Number <span className="required-asterisk">*</span></label>
                      <CustomInput
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(value) => handleFormChange('phone', value)}
                        error={formErrors.phone}
                      />
                    </div>
                    <div className="formField">
                      <label className="formLabel">Emergency Contact <span className="required-asterisk">*</span></label>
                      <CustomInput
                        placeholder="+91 98765 43211"
                        value={formData.emergencyContact}
                        onChange={(value) => handleFormChange('emergencyContact', value)}
                        error={formErrors.emergencyContact}
                      />
                    </div>
                    <div className="formField" style={{ gridColumn: '1 / -1' }}>
                      <label className="formLabel">Address</label>
                      <CustomInput
                        placeholder="Enter full address (optional)"
                        value={formData.address}
                        onChange={(value) => handleFormChange('address', value)}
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
                    <div className="formField" style={{ gridColumn: '1 / -1' }}>
                      <label className="formLabel">Assigned Area / Block <span className="required-asterisk">*</span></label>
                      <CustomInput
                        placeholder="e.g., Route 3 - Gachibowli to School"
                        value={formData.assignedArea}
                        onChange={(value) => handleFormChange('assignedArea', value)}
                        error={formErrors.assignedArea}
                      />
                    </div>
                    <div className="formField" style={{ gridColumn: '1 / -1' }}>
                      <label className="formLabel">Supervisor</label>
                      <CustomInput
                        placeholder="Enter supervisor name (or N/A)"
                        value={formData.supervisor}
                        onChange={(value) => handleFormChange('supervisor', value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="modalFooter">
                <button type="button" className="btnSecondary" onClick={handleCloseAddStaff}>
                  Cancel
                </button>
                <button type="submit" className="btnFooterPrimary">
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
};

export default OperationalStaff;
// import React from 'react'

// export default function OperationalStaff() {
//   return (
//     <div>
//       OperationalStaff
//     </div>
//   )
// }
