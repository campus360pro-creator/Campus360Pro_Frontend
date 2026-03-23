import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Menu,
  NotepadText,
  School,
  Users,
  X,
  ChevronDown,
  ChevronRight,
  DollarSign,
  FileText,
  CreditCard,
  BarChart3,
  UserCheck,
  ClipboardList,
  IdCardLanyard,
  Settings,
  UserCheck2,
  User,
  Wallet,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    color: "#6366f1",
    href: "/",
  },
  {
    name: "Admission",
    icon: NotepadText,
    color: "#EC4899",
    href: "/admission",
  },
  {
    name: "Employees",
    icon: IdCardLanyard,
    color: "#10B981",
    href: "/employees",
    subItems: [
      {
        name: "Teachers",
        icon: GraduationCap,
        href: "/teachers",
      },
      {
        name: "Administration",
        icon: DollarSign,
        href: "/employee-adminstration",
      },
      {
        name: "Operational Staff",
        icon: User,
        href: "/operational-staff",
      },
    ],
  },
  {
    name: "Classes",
    icon: School,
    color: "#F59E0B",
    href: "/classes",
  },
  {
    name: "Academics",
    icon: BookOpen,
    color: "#3B82F6",
    href: "/academics",
  },
  {
    name: "Financial Services",
    icon: DollarSign,
    color: "#059669",
    href: "/financial",
    subItems: [
      { name: "Fee Management", icon: CreditCard, href: "/fee-management" },
      {
        name: "Salary Management",
        icon: DollarSign,
        href: "/salary-management",
      },
      {
        name: "Other expenses",
        icon: Wallet,
        href: "/other-expenses",
      },
      {
        name: "Financial Reports",
        icon: BarChart3,
        href: "/financial-reports",
      },
    ],
  },
  {
    name: "Student Services",
    icon: Users,
    color: "#8B5CF6",
    href: "/students",
    subItems: [
      {
        name: "Student Management",
        icon: UserCheck,
        href: "/student-management",
      },
      { name: "Attendance", icon: ClipboardList, href: "/student-attendence" },
      { name: "Grades", icon: BookOpen, href: "/student-grades" },
    ],
  },
  {
    name: "User Management",
    icon: UserCheck2,
    color: "#4cb0c6ff",
    href: "/user-management",
  },
  {
    name: "Settings",
    icon: Settings,
    color: "#343736ff",
    href: "/settings",
  },
];
