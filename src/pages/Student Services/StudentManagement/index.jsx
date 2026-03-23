import React, { useMemo, useState } from 'react'
import './style.scss'
import StudentCategories from '../../../components/StudentManagementServices/StudentComponents/Categories'
import StudentClasses from '../../../components/StudentManagementServices/StudentComponents/Classes'
import ClassSections from '../../../components/StudentManagementServices/StudentComponents/Sections'
import StudentsTable from '../../../components/StudentManagementServices/StudentComponents/StudentsTable'
import StudentDetailModal from '../../../components/StudentManagementServices/StudentComponents/StudentDetailModalComponents/StudentDetailModal'
import BackBtn from "../../../components/BackBtn"

function buildStudentDetailData(student) {
  if (!student) return null

  const totalAttendanceDays = 210
  const presentDays = Math.round((student.attendance / 100) * totalAttendanceDays)
  const leaveDays = Math.max(0, Math.floor(presentDays * 0.05))
  const absentDays = Math.max(0, totalAttendanceDays - presentDays - leaveDays)

  const status = student.status === 'pending' ? 'Pending' : 'Active'
  const outstandingAmount = status === 'Pending' ? 23000 : 3000
  const paidAmount = 85000 - outstandingAmount

  return {
    id: student.admissionNo || `STD-${student.roll}`,
    roll: String(student.roll),
    personal: {
      name: student.name,
      gender: student.gender,
      dob: student.dob,
      blood: student.roll % 3 === 0 ? 'O+' : 'B+',
      height: `${135 + (student.roll % 15)} cm`,
      weight: `${35 + (student.roll % 12)} kg`,
      address: student.address,
      course: student.className ? `${student.className} • Section ${student.section}` : 'General Curriculum',
    },
    academic: {
      gpa: (3 + (student.roll % 12) * 0.05).toFixed(2),
      standing: status === 'Pending' ? 'Probation' : 'Pass',
      promotionEligible: status === 'Pending' ? 'Pending' : 'Yes',
      subjects: [
        { name: 'Mathematics', score: 88, grade: 'A' },
        { name: 'Science', score: 84, grade: 'A' },
        { name: 'English', score: 79, grade: 'B' },
        { name: 'Social Studies', score: 82, grade: 'A' },
        { name: 'Computer Science', score: 91, grade: 'A+' },
      ],
    },
    attendance: {
      total: totalAttendanceDays,
      present: presentDays,
      absent: absentDays,
      leave: leaveDays,
    },
    financial: {
      totalFee: 85000,
      paid: paidAmount,
      outstanding: outstandingAmount,
      scholarship: student.scholarship?.includes('Merit') ? 15000 : 0,
      transport: student.transport || 'Not Opted',
    },
    guardians: [
      {
        name: student.guardian,
        occupation: student.roll % 2 === 0 ? 'Engineer' : 'Business Owner',
        phone: student.phone,
        email: `father.${student.roll}@schoolmail.com`,
        income: 900000,
      },
      {
        name: `${student.guardian} (Spouse)`,
        occupation: student.roll % 3 === 0 ? 'Teacher' : 'Homemaker',
        phone: student.emergencyContact,
        email: `mother.${student.roll}@schoolmail.com`,
        income: 650000,
      },
    ],
    health: {
      conditions: student.healthNotes === '—' ? 'None reported' : student.healthNotes,
      allergies: student.healthNotes === 'Peanut allergy' ? 'Peanuts' : 'None',
      vaccination: 'Up to date',
    },
    administrative: {
      admissionDate: student.admissionDate,
      transport: student.transport || 'Day Scholar',
      hostel: student.roll % 5 === 0 ? 'Resident' : 'Day Scholar',
      docsVerified: status === 'Pending' ? 'Pending' : 'Yes',
      previousSchool: 'Springfield Public School',
    },
    extracurricular: {
      sports: student.roll % 3 === 0 ? 'Basketball' : 'Football',
      clubs: student.roll % 4 === 0 ? 'Science Club' : 'Art Club',
      achievements:
        student.roll % 6 === 0 ? 'Won inter-school quiz competition' : 'Participated in annual cultural fest',
    },
    emergency: {
      primary: student.guardian,
      primaryPhone: student.phone,
      secondary: `${student.guardian} (Spouse)`,
      secondaryPhone: student.emergencyContact,
    },
  }
}

// Hierarchical mock data
const MOCK = {
  categories: [
    { id: 'preprimary', name: 'Pre-Primary', numClasses: 3, sections: 9, enrolled: 198 },
    { id: 'primary', name: 'Primary', numClasses: 5, sections: 15, enrolled: 520 },
    { id: 'secondary', name: 'Secondary', numClasses: 4, sections: 12, enrolled: 410 },
  ],
  classes: {
    preprimary: [
      { id: 'nursery', name: 'Nursery', sections: 3, capacity: 90, enrolled: 72 },
      { id: 'lkg', name: 'LKG', sections: 3, capacity: 90, enrolled: 68 },
      { id: 'ukg', name: 'UKG', sections: 3, capacity: 90, enrolled: 58 },
    ],
    primary: [
      { id: 'c1', name: 'Class 1', sections: 3, capacity: 90, enrolled: 80 },
      { id: 'c2', name: 'Class 2', sections: 3, capacity: 90, enrolled: 86 },
      { id: 'c3', name: 'Class 3', sections: 3, capacity: 90, enrolled: 103 },
      { id: 'c4', name: 'Class 4', sections: 3, capacity: 90, enrolled: 125 },
      { id: 'c5', name: 'Class 5', sections: 3, capacity: 90, enrolled: 126 },
    ],
    secondary: [
      { id: 'c6', name: 'Class 6', sections: 3, capacity: 90, enrolled: 98 },
      { id: 'c7', name: 'Class 7', sections: 3, capacity: 90, enrolled: 105 },
      { id: 'c8', name: 'Class 8', sections: 3, capacity: 90, enrolled: 102 },
      { id: 'c9', name: 'Class 9', sections: 3, capacity: 90, enrolled: 105 },
    ],
  },
}

function generateSectionsForClass(classId, className, count) {
  const sections = []
  const labels = ['A', 'B', 'C', 'D', 'E']
  for (let i = 0; i < count; i++) {
    const enrolled = 24 + Math.floor(Math.random() * 8)
    const capacity = 30
    sections.push({
      id: `${classId}-${labels[i]}`,
      name: labels[i],
      className,
      enrolled,
      capacity,
    })
  }
  return sections
}

function generateStudents(sectionId) {
  // simple deterministic mock
  const students = []
  const size = 20 + Math.floor(Math.random() * 8)
  for (let i = 1; i <= size; i++) {
    students.push({
      roll: i,
      name: `Student ${i}`,
      guardian: `Guardian ${i}`,
      phone: `98${(10000000 + i * 137).toString().slice(0, 8)}`,
      status: i % 9 === 0 ? 'pending' : 'active',
    })
  }
  return students
}

export default function StudentManagement() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedSection, setSelectedSection] = useState(null)
  const [detailStudentData, setDetailStudentData] = useState(null)

  const classesForCategory = useMemo(() => {
    if (!selectedCategory) return []
    return MOCK.classes[selectedCategory.id] || []
  }, [selectedCategory])

  const sectionsForClass = useMemo(() => {
    if (!selectedClass) return []
    return generateSectionsForClass(selectedClass.id, selectedClass.name, selectedClass.sections)
  }, [selectedClass])

  const studentsForSection = useMemo(() => {
    if (!selectedSection) return []
    const list = generateStudents(selectedSection.id)
    // enrich with more admin-centric fields for modal
    return list.map((s) => ({
      ...s,
      className: selectedClass?.name,
      section: selectedSection?.name,
      gender: s.roll % 2 === 0 ? 'Male' : 'Female',
      dob: '2012-05-12',
      category: s.roll % 4 === 0 ? 'OBC' : 'General',
      admissionNo: `ADM${10000 + s.roll}`,
      admissionDate: '2021-06-15',
      attendance: 85 + (s.roll % 10),
      lastExamScore: 70 + (s.roll % 20),
      guardianRelation: 'Father',
      email: `student${s.roll}@school.edu`,
      address: '123, School Street, City',
      emergencyContact: `99${(20000000 + s.roll * 97).toString().slice(0, 8)}`,
      feeStatus: s.roll % 6 === 0 ? 'Pending' : 'Clear',
      pendingAmount: s.roll % 6 === 0 ? '₹2,500' : '₹0',
      scholarship: s.roll % 7 === 0 ? 'Merit 25%' : 'None',
      transport: s.roll % 3 === 0 ? 'Bus Route A' : 'None',
      documents: 'Aadhar, Birth Cert, TC',
      healthNotes: s.roll % 8 === 0 ? 'Peanut allergy' : '—',
    }))
  }, [selectedSection])

  if (detailStudentData) {
    return (
      <div className="students-page students-page--detail">
        <div className="students-page__detail-nav">
          <BackBtn
            className="students-page__back-btn"
            onClick={() => setDetailStudentData(null)}
          />
        </div>

        <div className="students-page__detail-container">
          <StudentDetailModal
            studentData={detailStudentData}
            status={detailStudentData?.administrative?.docsVerified === 'Pending' ? 'Pending' : 'Active'}
            title={`${detailStudentData.personal.name}`}
            subtitle={detailStudentData.personal.course}
            // footerText="Campus360 Pro • Student Information Portal"
            onDataChange={(updated) => {
              setDetailStudentData(updated)
              console.log('Student detail updated:', updated)
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="students-page">
      <div className="students-page__header">
        <h2 className="students-page__title">Students</h2>
        <p className="students-page__subtitle">Navigate by category → class → section</p>
      </div>

      {!selectedCategory && (
        <div className="students-page__hero">
          <div className="students-page__hero-card">
            <div style={{fontSize:16,fontWeight:700,color:'#111827',marginBottom:6}}>Manage your students with ease</div>
            <div style={{fontSize:13,color:'#6b7280'}}>Drill into categories, classes, sections and view detailed student profiles.</div>
          </div>
          <div className="students-page__kpis">
            <div className="students-page__kpi"><div className="students-page__kpi-label">Total Students</div><div className="students-page__kpi-value">1,247</div></div>
            <div className="students-page__kpi"><div className="students-page__kpi-label">Active Sections</div><div className="students-page__kpi-value">36</div></div>
            <div className="students-page__kpi"><div className="students-page__kpi-label">Attendance Today</div><div className="students-page__kpi-value">94.2%</div></div>
            <div className="students-page__kpi"><div className="students-page__kpi-label">Pending Fees</div><div className="students-page__kpi-value">₹2.45L</div></div>
          </div>
        </div>
      )}

      {!selectedCategory && (
        <StudentCategories items={MOCK.categories} onSelect={setSelectedCategory} />
      )}

      {selectedCategory && !selectedClass && (
        <StudentClasses
          title={selectedCategory.name}
          items={classesForCategory}
          onSelect={setSelectedClass}
          onBack={() => setSelectedCategory(null)}
        />
      )}

      {selectedCategory && selectedClass && !selectedSection && (
        <ClassSections
          title={selectedClass.name}
          items={sectionsForClass}
          onSelect={setSelectedSection}
          onBack={() => setSelectedClass(null)}
        />
      )}

      {selectedCategory && selectedClass && selectedSection && (
        <StudentsTable
          section={selectedSection}
          students={studentsForSection}
          onBack={() => setSelectedSection(null)}
          onSelectStudent={(student) => {
            const detailData = buildStudentDetailData(student)
            setDetailStudentData(detailData)
          }}
        />
      )}

    </div>
  )
}
