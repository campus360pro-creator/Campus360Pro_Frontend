import { useEffect, useMemo, useState } from "react";
import TeacherStatsCards from "./components/TeacherStatsCards";
import TeacherCategories from "./components/TeacherCategories";
import TeachersTable from "./components/TeachersTable";
import TeacherDetailModal from "./components/TeacherDetailModal";
import TeacherForm from "./components/TeacherForm";
import teachersData from "../../../data/teachersData.json";
import usePageTitle from "../../../hooks/usePageTitle";
import "./teachersPage.scss";

export default function Teachers() {
  usePageTitle("Teachers");

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [detailTeacher, setDetailTeacher] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [designationFilter, setDesignationFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("add");
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [allTeachersData, setAllTeachersData] = useState([]);

  useEffect(() => {
    setAllTeachersData(teachersData.teachers || []);
  }, []);

  const teachersForCategory = useMemo(() => {
    if (!selectedCategory) return [];
    let teachers = [];
    const categoryKey =
      selectedCategory.id === "pre-primary" ? "prePrimary" : selectedCategory.id;
    const sections = teachersData.sections[categoryKey] || [];
    sections.forEach((section) => {
      const sectionTeachers = allTeachersData.filter((teacher) =>
        teacher.classesAssigned.some((cls) =>
          cls.includes(section.name.split(" ")[0]),
        ),
      );
      teachers.push(...sectionTeachers);
    });
    if (teachers.length === 0) {
      teachers = allTeachersData.filter((teacher) =>
        selectedCategory.id === "primary"
          ? teacher.subjects.some((sub) =>
              [
                "Mathematics",
                "English",
                "Science",
                "Social Studies",
                "Hindi",
                "EVS",
              ].includes(sub),
            )
          : selectedCategory.id === "secondary"
            ? teacher.subjects.some((sub) =>
                [
                  "Mathematics",
                  "Physics",
                  "Chemistry",
                  "Biology",
                  "History",
                  "Geography",
                  "Economics",
                  "Computer Science",
                ].includes(sub),
              )
            : teacher.subjects.some((sub) =>
                [
                  "Art & Craft",
                  "Music",
                  "Dance",
                  "Physical Education",
                  "Yoga",
                  "Library Science",
                ].includes(sub),
              ),
      );
    }
    return teachers;
  }, [selectedCategory, allTeachersData]);

  const filteredTeachers = useMemo(() => {
    let teachers = teachersForCategory;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      teachers = teachers.filter(
        (teacher) =>
          teacher.name.toLowerCase().includes(q) ||
          teacher.employeeId.toLowerCase().includes(q) ||
          teacher.subjects.some((subject) =>
            subject.toLowerCase().includes(q),
          ) ||
          teacher.designation.toLowerCase().includes(q) ||
          teacher.department.toLowerCase().includes(q),
      );
    }
    if (statusFilter !== "all") {
      teachers = teachers.filter((teacher) => teacher.status === statusFilter);
    }
    if (designationFilter !== "all") {
      teachers = teachers.filter(
        (teacher) => teacher.designation === designationFilter,
      );
    }
    return teachers;
  }, [teachersForCategory, searchQuery, statusFilter, designationFilter]);

  const allTeachers = useMemo(
    () => teachersData.teachers || [],
    [],
  );

  const stats = useMemo(() => {
    const totalTeachers = allTeachers.length;
    const activeStaff = allTeachers.filter(
      (t) => t.status === "active" || t.status === "on_duty",
    ).length;
    const leadership = allTeachers.filter(
      (t) => t.designation.includes("Head") || t.designation.includes("Principal"),
    ).length;
    const avgSalary =
      allTeachers.length > 0
        ? Math.round(
            allTeachers.reduce((sum, t) => sum + Number(t.salary || 0), 0) /
              allTeachers.length,
          )
        : 0;
    return { totalTeachers, activeStaff, leadership, avgSalary };
  }, [allTeachers]);

  const handleAddTeacher = () => {
    setFormMode("add");
    setEditingTeacher(null);
    setIsFormOpen(true);
  };

  const handleEditTeacher = (teacher) => {
    setFormMode("edit");
    setEditingTeacher(teacher);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (teacherData, mode) => {
    if (mode === "add") {
      setAllTeachersData((prev) => [...prev, teacherData]);
    } else if (mode === "edit") {
      setAllTeachersData((prev) =>
        prev.map((t) => (t.id === teacherData.id ? teacherData : t)),
      );
    }
  };

  return (
    <div className="teachers-page">
      <div className="teachers-page__header">
        <div className="teachers-page__heading">
          <h2 className="teachers-page__title">Teachers</h2>
          <p className="teachers-page__subtitle">
            Manage teaching staff and their assignments.
          </p>
        </div>
        <button
          type="button"
          className="teachers-page__add-btn"
          onClick={handleAddTeacher}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5V19M5 12H19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Add Teacher
        </button>
      </div>
      <TeacherStatsCards stats={stats} />
      <div className="teachers-page__filters">
        <div className="teachers-page__search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
            <path
              d="M21 21L16.65 16.65"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search teachers by name, ID, or subject..."
            className="teachers-page__search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="teachers-page__filter-group">
          <select
            className="teachers-page__filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="on_duty">On Duty</option>
            <option value="on_leave">On Leave</option>
            <option value="inactive">Inactive</option>
          </select>
          <select
            className="teachers-page__filter-select"
            value={designationFilter}
            onChange={(e) => setDesignationFilter(e.target.value)}
          >
            <option value="all">All Designations</option>
            <option value="Teacher">Teacher</option>
            <option value="Senior Teacher">Senior Teacher</option>
            <option value="Head Teacher">Head Teacher</option>
            <option value="Vice Principal">Vice Principal</option>
            <option value="Principal">Principal</option>
          </select>
        </div>
      </div>
      {!selectedCategory && (
        <div className="teachers-page__hero">
          <div className="teachers-page__hero-card">
            <div className="teachers-page__hero-title">
              Manage your teaching staff with ease
            </div>
            <div className="teachers-page__hero-subtitle">
              Browse by categories, sections and view detailed teacher profiles
              with schedules and performance data.
            </div>
          </div>
        </div>
      )}
      {!selectedCategory && (
        <TeacherCategories
          items={teachersData.categories}
          onSelect={setSelectedCategory}
        />
      )}
      {selectedCategory && (
        <TeachersTable
          teachers={filteredTeachers}
          onBack={() => setSelectedCategory(null)}
          onSelectTeacher={(t) => setDetailTeacher(t)}
        />
      )}
      <TeacherDetailModal
        open={!!detailTeacher}
        teacher={detailTeacher}
        onClose={() => setDetailTeacher(null)}
        onEdit={handleEditTeacher}
      />
      <TeacherForm
        isOpen={isFormOpen}
        mode={formMode}
        teacher={editingTeacher}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
