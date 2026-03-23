import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import { useMediaQuery } from '@mui/material';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  NotepadText,
  School,
  Users,
  X,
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
} from 'lucide-react';
import MenuIcon from '@mui/icons-material/Menu';
import CustomListInput from '../Form(MUI)/CustomListInput(Select)';
import './style.scss';

const drawerWidth = 280;

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  justifyContent: 'flex-end',
}));

const SIDEBAR_ITEMS = [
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

const BRANCH_OPTIONS = [
  "Main Campus",
  "North Branch",
  "South Branch",
  "East Branch",
  "West Branch",
  "Central Branch",
];

export default function MobileSidebar() {
  const isMobile = useMediaQuery('(max-width: 767px)'); // < 768px
  const [open, setOpen] = useState(false);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [expandedSections, setExpandedSections] = useState({});
  const navigate = useNavigate();

  // Don't render on desktop
  if (!isMobile) {
    return null;
  }

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleAddBranch = (branch) => {
    if (branch && !selectedBranches.includes(branch)) {
      setSelectedBranches([...selectedBranches, branch]);
    }
  };

  const handleRemoveBranch = (index) => {
    setSelectedBranches(selectedBranches.filter((_, i) => i !== index));
  };

  const toggleSection = (sectionName) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  const renderIcon = (IconComponent, color) => (
    <IconComponent size={20} style={{ color }} />
  );

  const renderMenuItem = (item, isSubItem = false) => (
    <NavLink 
      to={item.href} 
      key={item.href}
      style={{ textDecoration: 'none', color: 'inherit' }}
      onClick={handleDrawerClose}
    >
      {({ isActive }) => (
        <ListItem disablePadding>
          <ListItemButton
            className={`sidebar__item ${isActive ? 'sidebar__item--active' : ''} ${isSubItem ? 'sidebar__subitem' : ''}`}
            sx={{
              padding: isSubItem ? '0.5rem 1rem 0.5rem 2.5rem' : '0.75rem 1rem',
              marginBottom: '0.375rem',
              borderRadius: '0.5rem',
              '&:hover': {
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
              },
              ...(isActive && {
                backgroundColor: 'rgba(239, 68, 68, 0.12)',
                boxShadow: 'inset 0 0 0 1px rgba(239, 68, 68, 0.25)',
              }),
            }}
          >
            <ListItemIcon sx={{ minWidth: '20px', marginRight: '1rem' }}>
              {renderIcon(item.icon, item.color)}
            </ListItemIcon>
            <ListItemText 
              primary={item.name}
              primaryTypographyProps={{
                fontSize: isSubItem ? '0.8rem' : '0.875rem',
                fontWeight: isSubItem ? 400 : 500,
                color: isSubItem ? '#6b7280' : 'inherit',
                ...(isActive && isSubItem && {
                  color: '#ef4444',
                  fontWeight: 500,
                }),
              }}
            />
          </ListItemButton>
        </ListItem>
      )}
    </NavLink>
  );

  const renderDropdown = (item) => (
    <div key={item.href} className="sidebar__dropdown">
      <ListItem disablePadding>
        <ListItemButton
          className={`sidebar__item sidebar__dropdown-header ${expandedSections[item.name] ? 'sidebar__dropdown-header--expanded' : ''}`}
          onClick={() => toggleSection(item.name)}
          sx={{
            padding: '0.75rem 1rem',
            marginBottom: '0.375rem',
            borderRadius: '0.5rem',
            '&:hover': {
              backgroundColor: 'rgba(239, 68, 68, 0.08)',
            },
            ...(expandedSections[item.name] && {
              backgroundColor: 'rgba(239, 68, 68, 0.12)',
              boxShadow: 'inset 0 0 0 1px rgba(239, 68, 68, 0.25)',
            }),
          }}
        >
          <ListItemIcon sx={{ minWidth: '20px', marginRight: '1rem' }}>
            {renderIcon(item.icon, item.color)}
          </ListItemIcon>
          <ListItemText 
            primary={item.name}
            primaryTypographyProps={{
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          />
          <ChevronDown 
            size={16} 
            style={{ 
              transform: expandedSections[item.name] ? 'rotate(0deg)' : 'rotate(-90deg)',
              transition: 'transform 0.2s ease',
              color: '#6b7280'
            }} 
          />
        </ListItemButton>
      </ListItem>
      
      <Collapse in={expandedSections[item.name]} timeout="auto" unmountOnExit>
        <Box 
          sx={{ 
            marginLeft: '1.5rem',
            marginTop: '0.25rem',
            marginBottom: '0.5rem',
            borderLeft: '2px solid #e5e7eb',
            paddingLeft: '0.5rem',
            paddingBottom: '0.25rem',
          }}
        >
          <List disablePadding>
            {item.subItems.map(subItem => renderMenuItem(subItem, true))}
          </List>
        </Box>
      </Collapse>
    </div>
  );

  return (
    <>
      <IconButton
        color="inherit"
        aria-label="open drawer"
        onClick={handleDrawerOpen}
        edge="start"
        sx={{ 
          position: 'fixed',
          top: '0.8rem',
          left: '1.3rem',
          zIndex: 1200,
          // backgroundColor: 'blue',
          '&:hover': {
            backgroundColor: 'rgb(220, 220, 220)',
          },
          padding: '0.5rem',
        }}
      >
        <MenuIcon />
      </IconButton>
      
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: 'rgb(255, 254, 254)',
            borderRight: '1px solid rgb(206, 207, 208)',
          },
        }}
        variant="temporary"
        anchor="left"
        open={open}
        onClose={handleDrawerClose}
      >
        <Box 
          className="sidebar__header"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem',
            marginBottom: '1rem',
          }}
        >
          <Box 
            className="sidebar__logo"
            sx={{
              fontSize: '1.15rem',
              fontWeight: 700,
              color: '#ef4444',
              whiteSpace: 'nowrap',
              cursor: 'pointer',
            }}
            onClick={() => {
              navigate('/');
              handleDrawerClose();
            }}
          >
            Campus360Pro
          </Box>
          <IconButton 
            onClick={handleDrawerClose}
            sx={{
              padding: '0.5rem',
              backgroundColor: 'rgb(230, 229, 229)',
              '&:hover': {
                backgroundColor: 'rgb(220, 220, 220)',
              },
            }}
          >
            <X size={22} />
          </IconButton>
        </Box>

        <Box sx={{ padding: '0 1rem', flex: 1, overflow: 'auto' }}>
          {/* Branch Selection */}
          <Box className="sidebar__branch-section" sx={{ marginBottom: '0.25rem' }}>
            <CustomListInput
              label="Branch"
              type="select"
              listItems={selectedBranches}
              onAddItem={handleAddBranch}
              onRemoveItem={handleRemoveBranch}
              options={BRANCH_OPTIONS}
              addButtonText="Select Branch"
              placeholder="Select Branch"
            />
          </Box>

          {/* Navigation */}
          <nav className="sidebar__nav">
            <List disablePadding>
              {SIDEBAR_ITEMS.map((item) => 
                item.subItems ? renderDropdown(item) : renderMenuItem(item)
              )}
            </List>
          </nav>
        </Box>
      </Drawer>
    </>
  );
}