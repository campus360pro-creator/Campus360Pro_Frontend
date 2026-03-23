import React, { useState } from 'react';
import { X, Plus, Download, Search, Filter, Edit2, Eye, CheckCircle, XCircle, Calendar, DollarSign, TrendingUp, Clock, Upload } from 'lucide-react';
import CustomTable from '../../../components/Table';
import CustomInput from '../../../components/Form(MUI)/CustomInput';
import CustomListInput from '../../../components/Form(MUI)/CustomListInput(Select)';
import CalenderInput from '../../../components/Form(MUI)/CalenderInput';
import Button from '../../../components/Form(MUI)/Button';
import './style.scss';

const OtherExpenses = () => {
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [filterData, setFilterData] = useState({
    startDate: '',
    endDate: '',
    category: '',
    status: '',
    source: '',
    minAmount: '',
    maxAmount: ''
  });
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: '',
    customCategory: '',
    timing: 'Daily',
    source: '',
    description: '',
    paymentMode: 'Cash',
    status: 'Pending',
    recurring: false,
    frequency: ''
  });
  
  const [expenses] = useState([
    { id: 1, date: '2024-12-20', category: 'Stationery', amount: 2500, source: 'Admin Office', status: 'Approved', paymentMode: 'Cash', enteredBy: 'John Doe', description: 'Office supplies' },
    { id: 2, date: '2024-12-19', category: 'Events', amount: 15000, source: 'Department', status: 'Pending', paymentMode: 'Bank', enteredBy: 'Jane Smith', description: 'Annual Day preparations' },
    { id: 3, date: '2024-12-18', category: 'Maintenance', amount: 8500, source: 'Hostel', status: 'Approved', paymentMode: 'UPI', enteredBy: 'Mike Johnson', description: 'AC repair' },
    { id: 4, date: '2024-12-17', category: 'Books & Library', amount: 12000, source: 'Library', status: 'Rejected', paymentMode: 'Bank', enteredBy: 'Sarah Wilson', description: 'New book purchases' },
    { id: 5, date: '2024-12-16', category: 'Transport', amount: 3500, source: 'Admin Office', status: 'Approved', paymentMode: 'Cash', enteredBy: 'John Doe', description: 'Staff transportation' },
    { id: 6, date: '2024-12-15', category: 'Utilities', amount: 5200, source: 'Admin Office', status: 'Approved', paymentMode: 'Bank', enteredBy: 'Mike Johnson', description: 'Electricity bill' },
  ]);

  const categories = [
    'Books & Library',
    'Events',
    'Snacks',
    'Maintenance',
    'Stationery',
    'Transport',
    'Utilities',
    'Other'
  ];

  const stats = [
    { label: 'Total Expenses', value: '₹46,700', subtext: 'This Month', icon: DollarSign, color: 'blue' },
    { label: 'Pending Approvals', value: '1', subtext: '₹15,000 pending', icon: Clock, color: 'orange' },
    { label: 'Top Category', value: 'Events', subtext: '₹15,000', icon: TrendingUp, color: 'green' },
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e, addAnother = false) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    if (!addAnother) {
      setShowModal(false);
    }
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      amount: '',
      category: '',
      customCategory: '',
      timing: 'Daily',
      source: '',
      description: '',
      paymentMode: 'Cash',
      status: 'Pending',
      recurring: false,
      frequency: ''
    });
  };

  const getDayFromDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  const tableColumns = [
    {
      key: 'date',
      header: 'Date',
      render: (row) => (
        <div className="expenses__date-cell">
          <div>{row.date}</div>
          <div className="expenses__date-day">{getDayFromDate(row.date)}</div>
        </div>
      )
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => (
        <span className="expenses__category-badge">{row.category}</span>
      )
    },
    {
      key: 'amount',
      header: 'Amount',
      format: 'currency',
      currencyPrefix: '₹'
    },
    {
      key: 'source',
      header: 'Source'
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className={`expenses__status expenses__status--${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      )
    },
    {
      key: 'paymentMode',
      header: 'Payment Mode'
    },
    {
      key: 'enteredBy',
      header: 'Entered By'
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="expenses__actions">
          <Button
            variant="filled"
            color="primary"
            // icon={<Eye size={16} />}
            size="small"
            className="expenses__action-btn"
            title="View">
                View
            </Button>
          <Button
            variant="outlined"
            color="primary"
            // icon={<Edit2 size={16} />}
            size="small"
            className="expenses__action-btn"
            title="Edit">
                Edit
            </Button>
          {row.status === 'Pending' && (
            <>
              <Button
                variant="text"
                color="primary"
                icon={<CheckCircle size={16} />}
                className="expenses__action-btn expenses__action-btn--approve"
                title="Approve"
              >
                Approve
              </Button>
              <Button
                variant="text"
                color="primary"
                icon={<XCircle size={16} />}
                className="expenses__action-btn expenses__action-btn--reject"
                title="Reject"
              >
                Reject
              </Button>
            </>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="expenses">
      <main className="expenses__main">
        {/* Header */}
        <header className="expenses__header">
          <div className="expenses__header-content">
            <div>
              <h2 className="expenses__title">Other Expenses</h2>
              <p className="expenses__subtitle">Track, approve, and manage non-fee institutional expenses</p>
            </div>
            <div className="expenses__header-actions">
              <Button
                variant="outlined"
                color="primary"
                startIcon={<Download size={18} />}
                className="expenses__btn expenses__btn--secondary"
              >
                Export Report
              </Button>
              <Button
                variant="filled"
                color="primary"
                startIcon={<Plus size={18} />}
                onClick={() => setShowModal(true)}
                className="expenses__btn expenses__btn--primary"
              >
                Add Expense
              </Button>
            </div>
          </div>
        </header>

        {/* Stats Overview */}
        <section className="expenses__stats">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`expenses__stat-card expenses__stat-card--${stat.color}`}>
                <div className="expenses__stat-icon">
                  <Icon size={24} />
                </div>
                <div className="expenses__stat-content">
                  <div className="expenses__stat-label">{stat.label}</div>
                  <div className="expenses__stat-value">{stat.value}</div>
                  <div className="expenses__stat-subtext">{stat.subtext}</div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Filters & Search */}
        <section className="expenses__controls">
          <div className="expenses__search">
            <CustomInput
              type="text"
              placeholder="Search by description, source, or entered by..."
              value={searchValue}
              onChange={setSearchValue}
              startIcon={<Search size={20} />}
              className="expenses__search-input"
            />
          </div>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<Filter size={18} />}
            onClick={() => setShowFilters(!showFilters)}
            className="expenses__filter-btn"
          >
            Filters
          </Button>
        </section>

        {/* Filter Panel */}
        {showFilters && (
          <section className="expenses__filter-panel">
            <div className="expenses__filter-grid">
              <div className="expenses__filter-item">
                <CalenderInput
                  label="Date Range"
                  mode="range"
                  startDate={filterData.startDate}
                  endDate={filterData.endDate}
                  onStartDateChange={(value) => setFilterData(prev => ({ ...prev, startDate: value }))}
                  onEndDateChange={(value) => setFilterData(prev => ({ ...prev, endDate: value }))}
                />
              </div>
              <div className="expenses__filter-item">
                <CustomListInput
                  label="Category"
                  type="select"
                  singleSelect={true}
                  value={filterData.category}
                  onChange={(value) => setFilterData(prev => ({ ...prev, category: value }))}
                  options={[
                    { value: '', label: 'All Categories' },
                    ...categories.map(cat => ({ value: cat, label: cat }))
                  ]}
                />
              </div>
              <div className="expenses__filter-item">
                <CustomListInput
                  label="Status"
                  type="select"
                  singleSelect={true}
                  value={filterData.status}
                  onChange={(value) => setFilterData(prev => ({ ...prev, status: value }))}
                  options={[
                    { value: '', label: 'All Status' },
                    { value: 'Approved', label: 'Approved' },
                    { value: 'Pending', label: 'Pending' },
                    { value: 'Rejected', label: 'Rejected' }
                  ]}
                />
              </div>
              <div className="expenses__filter-item">
                <CustomListInput
                  label="Source"
                  type="select"
                  singleSelect={true}
                  value={filterData.source}
                  onChange={(value) => setFilterData(prev => ({ ...prev, source: value }))}
                  options={[
                    { value: '', label: 'All Sources' },
                    { value: 'Department', label: 'Department' },
                    { value: 'Hostel', label: 'Hostel' },
                    { value: 'Library', label: 'Library' },
                    { value: 'Admin Office', label: 'Admin Office' }
                  ]}
                />
              </div>
              <div className="expenses__filter-item">
                <label className="expenses__label">Amount Range</label>
                <div className="expenses__amount-range">
                  <CustomInput
                    type="number"
                    placeholder="Min"
                    value={filterData.minAmount}
                    onChange={(value) => setFilterData(prev => ({ ...prev, minAmount: value }))}
                    className="expenses__input--small"
                  />
                  <span>-</span>
                  <CustomInput
                    type="number"
                    placeholder="Max"
                    value={filterData.maxAmount}
                    onChange={(value) => setFilterData(prev => ({ ...prev, maxAmount: value }))}
                    className="expenses__input--small"
                  />
                </div>
              </div>
              <div className="expenses__filter-item expenses__filter-item--actions">
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  className="expenses__btn expenses__btn--small expenses__btn--secondary expenses__filter-action-btn"
                  onClick={() => setFilterData({
                    startDate: '',
                    endDate: '',
                    category: '',
                    status: '',
                    source: '',
                    minAmount: '',
                    maxAmount: ''
                  })}
                >
                  Clear
                </Button>
                <Button
                  variant="filled"
                  color="primary"
                  size="small"
                  className="expenses__btn expenses__btn--small expenses__btn--primary expenses__filter-action-btn"
                >
                  Apply
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Expense Table */}
        <section className="expenses__table-container">
          <CustomTable 
            columns={tableColumns}
            data={expenses}
            className="expenses__table"
          />
        </section>
      </main>

      {/* Add Expense Modal */}
      {showModal && (
        <div className="expenses__modal-overlay" onClick={() => setShowModal(false)}>
          <div className="expenses__modal" onClick={(e) => e.stopPropagation()}>
            <div className="expenses__modal-header">
              <h3 className="expenses__modal-title">Add New Expense</h3>
              <Button
                variant="text"
                color="primary"
                icon={<X size={20} />}
                onClick={() => setShowModal(false)}
                className="expenses__modal-close"
              />
            </div>

            <form className="expenses__form" onSubmit={handleSubmit}>
              <div className="expenses__form-section">
                <h4 className="expenses__form-section-title">Auto-Generated Information</h4>
                <div className="expenses__form-grid">
                  <div className="expenses__form-group">
                    <label className="expenses__label">Expense Date *</label>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="expenses__input" 
                      required
                    />
                  </div>
                  <div className="expenses__form-group">
                    <label className="expenses__label">Day</label>
                    <input 
                      type="text" 
                      value={getDayFromDate(formData.date)}
                      className="expenses__input" 
                      readOnly
                      disabled
                    />
                  </div>
                  <div className="expenses__form-group expenses__form-group--full">
                    <label className="expenses__label">Entered By</label>
                    <input 
                      type="text" 
                      value="John Doe (Admin)"
                      className="expenses__input" 
                      readOnly
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="expenses__form-section">
                <h4 className="expenses__form-section-title">Expense Details</h4>
                <div className="expenses__form-grid">
                  <div className="expenses__form-group">
                    <CustomInput
                      label="Amount Spent"
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={(value) => setFormData(prev => ({ ...prev, amount: value }))}
                      placeholder="Enter amount"
                      isRequired
                    />
                  </div>
                  <div className="expenses__form-group">
                    <CustomListInput
                      label="Category"
                      type="select"
                      singleSelect={true}
                      value={formData.category}
                      onChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                      options={[
                        { value: '', label: 'Select Category' },
                        ...categories.map(cat => ({ value: cat, label: cat }))
                      ]}
                      isRequired
                    />
                  </div>
                  {formData.category === 'Other' && (
                    <div className="expenses__form-group expenses__form-group--full">
                      <CustomInput
                        label="Custom Category"
                        type="text"
                        name="customCategory"
                        value={formData.customCategory}
                        onChange={(value) => setFormData(prev => ({ ...prev, customCategory: value }))}
                        placeholder="Enter custom category"
                        isRequired
                      />
                    </div>
                  )}
                  <div className="expenses__form-group">
                    <CustomListInput
                      label="Expense Timing"
                      type="select"
                      singleSelect={true}
                      value={formData.timing}
                      onChange={(value) => setFormData(prev => ({ ...prev, timing: value }))}
                      options={[
                        { value: 'Daily', label: 'Daily' },
                        { value: 'Before Event', label: 'Before Event' },
                        { value: 'After Event', label: 'After Event' }
                      ]}
                    />
                  </div>
                  <div className="expenses__form-group">
                    <CustomListInput
                      label="Expense Source"
                      type="select"
                      singleSelect={true}
                      value={formData.source}
                      onChange={(value) => setFormData(prev => ({ ...prev, source: value }))}
                      options={[
                        { value: '', label: 'Select Source' },
                        { value: 'Department', label: 'Department' },
                        { value: 'Event', label: 'Event' },
                        { value: 'Hostel', label: 'Hostel' },
                        { value: 'Library', label: 'Library' },
                        { value: 'Admin Office', label: 'Admin Office' }
                      ]}
                      isRequired
                    />
                  </div>
                  <div className="expenses__form-group expenses__form-group--full">
                    <CustomInput
                      label="Description / Reason"
                      type="textarea"
                      name="description"
                      value={formData.description}
                      onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
                      placeholder="Enter detailed description"
                      isRequired
                    />
                  </div>
                  <div className="expenses__form-group">
                    <CustomListInput
                      label="Payment Mode"
                      type="select"
                      singleSelect={true}
                      value={formData.paymentMode}
                      onChange={(value) => setFormData(prev => ({ ...prev, paymentMode: value }))}
                      options={[
                        { value: 'Cash', label: 'Cash' },
                        { value: 'Bank', label: 'Bank' },
                        { value: 'UPI', label: 'UPI' }
                      ]}
                    />
                  </div>
                  <div className="expenses__form-group">
                    <CustomListInput
                      label="Expense Status"
                      type="select"
                      singleSelect={true}
                      value={formData.status}
                      onChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
                      options={[
                        { value: 'Pending', label: 'Pending' },
                        { value: 'Approved', label: 'Approved' },
                        { value: 'Rejected', label: 'Rejected' }
                      ]}
                    />
                  </div>
                  <div className="expenses__form-group expenses__form-group--full">
                    <label className="expenses__label">Upload Bill / Proof</label>
                    <div className="expenses__file-upload">
                      <Upload size={20} />
                      <input type="file" className="expenses__file-input" accept="image/*,.pdf" />
                      <span>Click to upload or drag and drop</span>
                    </div>
                  </div>
                  <div className="expenses__form-group expenses__form-group--full">
                    <label className="expenses__checkbox-label">
                      <input 
                        type="checkbox" 
                        name="recurring"
                        checked={formData.recurring}
                        onChange={handleInputChange}
                        className="expenses__checkbox"
                      />
                      <span>Recurring Expense</span>
                    </label>
                  </div>
                  {formData.recurring && (
                    <div className="expenses__form-group">
                      <CustomListInput
                        label="Frequency"
                        type="select"
                        singleSelect={true}
                        value={formData.frequency}
                        onChange={(value) => setFormData(prev => ({ ...prev, frequency: value }))}
                        options={[
                          { value: '', label: 'Select Frequency' },
                          { value: 'Daily', label: 'Daily' },
                          { value: 'Weekly', label: 'Weekly' },
                          { value: 'Monthly', label: 'Monthly' },
                          { value: 'Quarterly', label: 'Quarterly' },
                          { value: 'Yearly', label: 'Yearly' }
                        ]}
                        isRequired
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="expenses__form-actions">
                <Button
                  type="button"
                  variant="outlined"
                  color="primary"
                  onClick={() => setShowModal(false)}
                  className="expenses__btn expenses__btn--secondary"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  color="primary"
                  onClick={(e) => handleSubmit(e, true)}
                  className="expenses__btn expenses__btn--outline"
                >
                  Save & Add Another
                </Button>
                <Button
                  type="submit"
                  variant="filled"
                  color="primary"
                  className="expenses__btn expenses__btn--primary"
                >
                  Save Expense
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default OtherExpenses;