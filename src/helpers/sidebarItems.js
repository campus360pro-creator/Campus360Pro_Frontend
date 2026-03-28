import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  NotepadText,
  School,
  Users,
  ChevronDown,
  DollarSign,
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
    href: "/",
  },
  {
    name: "Admission",
    icon: NotepadText,
    href: "/admission",
  },
  {
    name: "Employees",
    icon: IdCardLanyard,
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
    href: "/classes",
  },
  {
    name: "Academics",
    icon: BookOpen,
    href: "/academics",
  },
  {
    name: "Financial Services",
    icon: DollarSign,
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
    href: "/user-management",
  },
  {
    name: "Settings",
    icon: Settings,
    href: "/settings",
  },
];
