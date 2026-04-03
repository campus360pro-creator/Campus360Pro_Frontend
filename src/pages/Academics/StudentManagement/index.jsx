import { useMemo, useState } from "react";
import usePageTitle from "../../../hooks/usePageTitle";
import CategoryCards from "./components/CategoryCards";
import ClassCards from "./components/ClassCards";
import SectionCards from "./components/SectionCards";
import StudentsTable from "./components/StudentsTable";
import StudentDetailPopup from "./components/StudentDetailPopup";
import "./styles.scss";

const DATA = {
  categories: [
    { id: "preprimary", name: "Pre-Primary", classes: 3, sections: 9, enrolled: 198 },
    { id: "primary", name: "Primary", classes: 5, sections: 15, enrolled: 520 },
    { id: "secondary", name: "Secondary", classes: 4, sections: 12, enrolled: 410 },
  ],
  classes: {
    preprimary: [
      { id: "nursery", name: "Nursery", sections: 3, capacity: 90, enrolled: 72 },
      { id: "lkg", name: "LKG", sections: 3, capacity: 90, enrolled: 68 },
      { id: "ukg", name: "UKG", sections: 3, capacity: 90, enrolled: 58 },
    ],
    primary: [
      { id: "c1", name: "Class 1", sections: 3, capacity: 90, enrolled: 80 },
      { id: "c2", name: "Class 2", sections: 3, capacity: 90, enrolled: 86 },
      { id: "c3", name: "Class 3", sections: 3, capacity: 90, enrolled: 103 },
      { id: "c4", name: "Class 4", sections: 3, capacity: 90, enrolled: 125 },
      { id: "c5", name: "Class 5", sections: 3, capacity: 90, enrolled: 126 },
    ],
    secondary: [
      { id: "c6", name: "Class 6", sections: 3, capacity: 90, enrolled: 98 },
      { id: "c7", name: "Class 7", sections: 3, capacity: 90, enrolled: 105 },
      { id: "c8", name: "Class 8", sections: 3, capacity: 90, enrolled: 102 },
      { id: "c9", name: "Class 9", sections: 3, capacity: 90, enrolled: 105 },
    ],
  },
};

function buildSections(selectedClass) {
  if (!selectedClass) return [];
  return ["A", "B", "C"].map((label, i) => ({
    id: `${selectedClass.id}-${label}`,
    name: label,
    className: selectedClass.name,
    enrolled: selectedClass.enrolled / 3 + i,
    capacity: 30,
  }));
}

function buildStudents(section, className) {
  if (!section) return [];
  return Array.from({ length: 24 }, (_, i) => {
    const roll = i + 1;
    return {
      id: `${section.id}-${roll}`,
      roll,
      name: `Student ${roll}`,
      guardian: `Guardian ${roll}`,
      phone: `98${(10000000 + roll * 137).toString().slice(0, 8)}`,
      status: roll % 9 === 0 ? "pending" : "active",
      className,
      section: section.name,
      attendance: 85 + (roll % 12),
      feeStatus: roll % 6 === 0 ? "Pending" : "Clear",
    };
  });
}

export default function StudentManagement() {
  usePageTitle("Student Management");

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const classesForCategory = useMemo(
    () => (selectedCategory ? DATA.classes[selectedCategory.id] || [] : []),
    [selectedCategory],
  );
  const sectionsForClass = useMemo(() => buildSections(selectedClass), [selectedClass]);
  const studentsForSection = useMemo(
    () => buildStudents(selectedSection, selectedClass?.name),
    [selectedSection, selectedClass],
  );

  return (
    <div className="student-management-page">
      <div className="student-management-page__header">
        <h2>Students</h2>
        <p>Navigate by category → class → section</p>
      </div>

      {!selectedCategory ? (
        <CategoryCards items={DATA.categories} onSelect={setSelectedCategory} />
      ) : null}

      {selectedCategory && !selectedClass ? (
        <ClassCards
          title={selectedCategory.name}
          items={classesForCategory}
          onSelect={setSelectedClass}
          onBack={() => setSelectedCategory(null)}
        />
      ) : null}

      {selectedCategory && selectedClass && !selectedSection ? (
        <SectionCards
          title={selectedClass.name}
          items={sectionsForClass}
          onSelect={setSelectedSection}
          onBack={() => setSelectedClass(null)}
        />
      ) : null}

      {selectedCategory && selectedClass && selectedSection ? (
        <StudentsTable
          section={selectedSection}
          students={studentsForSection}
          onBack={() => setSelectedSection(null)}
          onViewStudent={setSelectedStudent}
        />
      ) : null}

      <StudentDetailPopup student={selectedStudent} onClose={() => setSelectedStudent(null)} />
    </div>
  );
}