import React, { useState, useEffect } from 'react'
import CustomInput from '../../../../components/Form(MUI)/CustomInput'
import CustomListInput from '../../../../components/Form(MUI)/CustomListInput(Select)'
import TextArea from '../../../../components/Form(MUI)/TextArea'
import './style.scss'

const TeacherForm = ({ 
  teacher = null, 
  isOpen, 
  onClose, 
  onSubmit, 
  mode = 'add'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    gender: 'Male',
    dob: '',
    email: '',
    phone: '',
    address: '',
    experience: 0,
    subjects: [],
    classesAssigned: [],
    qualification: '',
    department: '',
    designation: '',
    teacherLevel: '', // NEW FIELD ADDED HERE
    salary: 0,
    workHours: '9:00 AM - 4:00 PM',
    status: 'active',
    joinDate: '',
    emergencyContact: '',
    emergencyRelation: 'Spouse',
    previousSchools: []
  })

  const [errors, setErrors] = useState({})

  // Available options - ADD TEACHER LEVEL OPTIONS
  const teacherLevelOptions = [
    { value: '', label: 'Select Teacher Level' },
    { value: 'pre-primary', label: 'Pre-Primary' },
    { value: 'primary', label: 'Primary' },
    { value: 'secondary', label: 'Secondary' }
  ]

  const genderOptions = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' }
  ]

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'on_duty', label: 'On Duty' },
    { value: 'on_leave', label: 'On Leave' },
    { value: 'inactive', label: 'Inactive' }
  ]

  const qualificationOptions = [
    { value: '', label: 'Select Qualification' },
    { value: 'B.Ed', label: 'B.Ed' },
    { value: 'M.Ed', label: 'M.Ed' },
    { value: 'M.A', label: 'M.A' },
    { value: 'M.Sc', label: 'M.Sc' },
    { value: 'B.Sc', label: 'B.Sc' },
    { value: 'Ph.D', label: 'Ph.D' }
  ]

  const departmentOptions = [
    { value: '', label: 'Select Department' },
    { value: 'Primary', label: 'Primary' },
    { value: 'Secondary', label: 'Secondary' },
    { value: 'Arts', label: 'Arts' },
    { value: 'Physical Education', label: 'Physical Education' },
    { value: 'Science', label: 'Science' },
    { value: 'Languages', label: 'Languages' }
  ]

  const designationOptions = [
    { value: '', label: 'Select Designation' },
    { value: 'Teacher', label: 'Teacher' },
    { value: 'Senior Teacher', label: 'Senior Teacher' },
    { value: 'Head Teacher', label: 'Head Teacher' },
    { value: 'Vice Principal', label: 'Vice Principal' },
    { value: 'Principal', label: 'Principal' }
  ]

  const emergencyRelationOptions = [
    { value: 'Spouse', label: 'Spouse' },
    { value: 'Father', label: 'Father' },
    { value: 'Mother', label: 'Mother' },
    { value: 'Brother', label: 'Brother' },
    { value: 'Sister', label: 'Sister' },
    { value: 'Friend', label: 'Friend' }
  ]

  const subjectOptions = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'History', 'Geography', 'Economics', 'Computer Science', 'Art & Craft', 'Music', 'Dance', 'Physical Education']

  useEffect(() => {
    if (teacher && mode === 'edit') {
      setFormData({
        ...teacher,
        subjects: teacher.subjects || [],
        classesAssigned: teacher.classesAssigned || [],
        previousSchools: teacher.previousSchools || [],
        teacherLevel: teacher.teacherLevel || '' // Include teacherLevel in edit mode
      })
    } else if (mode === 'add') {
      setFormData({
        name: '',
        employeeId: '',
        gender: 'Male',
        dob: '',
        email: '',
        phone: '',
        address: '',
        experience: 0,
        subjects: [],
        classesAssigned: [],
        qualification: '',
        department: '',
        designation: '',
        teacherLevel: '', // Initialize teacherLevel in add mode
        salary: 0,
        workHours: '9:00 AM - 4:00 PM',
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0],
        emergencyContact: '',
        emergencyRelation: 'Spouse',
        previousSchools: []
      })
    }
    setErrors({})
  }, [teacher, mode, isOpen])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const addToList = (listType, value) => {
    if (value.trim() && !formData[listType].includes(value.trim())) {
      setFormData(prev => ({
        ...prev,
        [listType]: [...prev[listType], value.trim()]
      }))
    }
  }

  const removeFromList = (listType, index) => {
    setFormData(prev => ({
      ...prev,
      [listType]: prev[listType].filter((_, i) => i !== index)
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    // Required field validations
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Employee ID is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.teacherLevel) newErrors.teacherLevel = 'Teacher level is required' // NEW VALIDATION
    if (!formData.emergencyContact) newErrors.emergencyContact = 'Emergency Contact is required' // NEW VALIDATION
    if (!formData.emergencyRelation) newErrors.emergencyRelation = 'Emergency Relation is required' // NEW VALIDATION
    
    // Email format validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Phone validation (if provided)
    if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number'
    }

    // Experience validation
    if (formData.experience < 0) newErrors.experience = 'Experience cannot be negative'
    if (formData.experience > 50) newErrors.experience = 'Experience seems too high'

    // Salary validation
    if (formData.salary < 0) newErrors.salary = 'Salary cannot be negative'

    // Date validations
    if (formData.dob && new Date(formData.dob) > new Date()) {
      newErrors.dob = 'Date of birth cannot be in the future'
    }

    if (formData.joinDate && new Date(formData.joinDate) > new Date()) {
      newErrors.joinDate = 'Join date cannot be in the future'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const teacherData = {
      ...formData,
      id: mode === 'add' ? `T${Date.now()}` : teacher.id,
      isActiveToday: formData.status === 'active' || formData.status === 'on_duty',
      onDuty: formData.status === 'on_duty',
      leaveBalance: 15,
      lastAttendance: new Date().toISOString().split('T')[0],
      performanceRating: '4.0'
    }

    onSubmit(teacherData, mode)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="teacher-form-modal" role="dialog" aria-modal="true">
      <div className="teacher-form-modal__backdrop" onClick={onClose} />
      <div className="teacher-form-modal__panel">
        <div className="teacher-form-modal__header">
          <h3 className="teacher-form-modal__title">
            {mode === 'add' ? 'Add New Teacher' : 'Edit Teacher Profile'}
          </h3>
          <button className="teacher-form-modal__close" onClick={onClose}>✕</button>
        </div>

        <form className="teacher-form-modal__form" onSubmit={handleSubmit} noValidate>
          <div className="teacher-form-modal__body">
            {/* Personal Information */}
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">Personal Information</h4>
              <div className="teacher-form-modal__grid">
                <CustomInput
                  label="Name"
                  type="text"
                  value={formData.name}
                  onChange={(value) => handleInputChange('name', value)}
                  error={errors.name}
                  isRequired
                  required
                />

                <CustomInput
                  label="Employee ID"
                  type="text"
                  value={formData.employeeId}
                  onChange={(value) => handleInputChange('employeeId', value)}
                  error={errors.employeeId}
                  isRequired
                  required
                />

                <CustomInput
                  label="Gender"
                  type="select"
                  value={formData.gender}
                  onChange={(value) => handleInputChange('gender', value)}
                  options={genderOptions}
                />

                <CustomInput
                  label="Date of Birth"
                  type="date"
                  value={formData.dob}
                  onChange={(value) => handleInputChange('dob', value)}
                  error={errors.dob}
                />

                <CustomInput
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(value) => handleInputChange('email', value)}
                  error={errors.email}
                  isRequired
                  required
                />

                <CustomInput
                  label="Phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(value) => handleInputChange('phone', value)}
                  error={errors.phone}
                  placeholder="10-digit phone number"
                />

                <TextArea
                  label="Address"
                  value={formData.address}
                  onChange={(value) => handleInputChange('address', value)}
                  className="teacher-form-modal__field--full"
                  rows={1}
                />
              </div>
            </div>

            {/* Professional Information */}
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">Professional Information</h4>
              <div className="teacher-form-modal__grid">
                <CustomListInput
                  label="Teacher Level"
                  type="select"
                  value={formData.teacherLevel}
                  onChange={(value) => handleInputChange('teacherLevel', value)}
                  error={errors.teacherLevel}
                  options={teacherLevelOptions}
                  singleSelect
                  isRequired
                />

                <CustomInput
                  label="Experience (Years)"
                  type="number"
                  value={formData.experience}
                  onChange={(value) => handleInputChange('experience', value)}
                  error={errors.experience}
                  min="0"
                  max="50"
                />

                <CustomListInput
                  label="Qualification"
                  type="select"
                  value={formData.qualification}
                  onChange={(value) => handleInputChange('qualification', value)}
                  options={qualificationOptions}
                  singleSelect
                />

                <CustomListInput
                  label="Department"
                  type="select"
                  value={formData.department}
                  onChange={(value) => handleInputChange('department', value)}
                  options={departmentOptions}
                  singleSelect
                />

                <CustomListInput
                  label="Designation"
                  type="select"
                  value={formData.designation}
                  onChange={(value) => handleInputChange('designation', value)}
                  options={designationOptions}
                  singleSelect
                />

                <CustomInput
                  label="Salary"
                  type="number"
                  value={formData.salary}
                  onChange={(value) => handleInputChange('salary', value)}
                  error={errors.salary}
                  min="0"
                />

                <CustomListInput
                  label="Status"
                  type="select"
                  value={formData.status}
                  onChange={(value) => handleInputChange('status', value)}
                  options={statusOptions}
                  singleSelect
                />

                <CustomInput
                  label="Join Date"
                  type="date"
                  value={formData.joinDate}
                  onChange={(value) => handleInputChange('joinDate', value)}
                  error={errors.joinDate}
                />

                <CustomInput
                  label="Work Hours"
                  type="text"
                  value={formData.workHours}
                  onChange={(value) => handleInputChange('workHours', value)}
                  placeholder="9:00 AM - 4:00 PM"
                />
              </div>
            </div>

            {/* Subjects */}
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">Teaching Subjects</h4>
              <CustomListInput
                label="Subjects"
                type="select"
                listItems={formData.subjects}
                onAddItem={(value) => addToList('subjects', value)}
                onRemoveItem={(index) => removeFromList('subjects', index)}
                options={subjectOptions}
                addButtonText="Add Subject"
              />
            </div>

            {/* Classes Assigned */}
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">Classes Assigned</h4>
              <CustomListInput
                label="Classes"
                type="text"
                listItems={formData.classesAssigned}
                onAddItem={(value) => addToList('classesAssigned', value)}
                onRemoveItem={(index) => removeFromList('classesAssigned', index)}
                placeholder="e.g., Class 10-A"
                addButtonText="Add Class"
              />
            </div>

            {/* Previous Schools */}
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">Previous Schools</h4>
              <CustomListInput
                label="Previous Schools"
                type="text"
                listItems={formData.previousSchools}
                onAddItem={(value) => addToList('previousSchools', value)}
                onRemoveItem={(index) => removeFromList('previousSchools', index)}
                placeholder="School name"
                addButtonText="Add School"
              />
            </div>

            {/* Emergency Contact */}
            <div className="teacher-form-modal__section">
              <h4 className="teacher-form-modal__section-title">Emergency Contact</h4>
              <div className="teacher-form-modal__grid">
                <CustomInput
                  label="Emergency Contact"
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(value) => handleInputChange('emergencyContact', value)}
                  placeholder="10-digit phone number"
                  error={errors.emergencyContact}
                  isRequired
                  required
                />

                <CustomListInput
                  label="Relation"
                  type="select"
                  value={formData.emergencyRelation}
                  onChange={(value) => handleInputChange('emergencyRelation', value)}
                  options={emergencyRelationOptions}
                  error={errors.emergencyRelation}
                  singleSelect
                  isRequired
                />
              </div>
            </div>
          </div>

          <div className="teacher-form-modal__footer">
            <button
              type="button"
              className="teacher-form-modal__btn teacher-form-modal__btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="teacher-form-modal__btn teacher-form-modal__btn--primary"
            >
              {mode === 'add' ? 'Add Teacher' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TeacherForm