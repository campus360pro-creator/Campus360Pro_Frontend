# Campus360Pro — UI Rules & Design System
> Version 1.0 | Last updated: 2026-04-14  
> Stack: React 19 + Vite + MUI v7 + SCSS + Framer Motion + Lucide React

---

## Table of Contents
1. [Design Principles](#1-design-principles)
2. [Design Tokens](#2-design-tokens)
3. [Typography System](#3-typography-system)
4. [Spacing System](#4-spacing-system)
5. [Component Guidelines](#5-component-guidelines)
6. [Sidebar Rules](#6-sidebar-rules)
7. [Screen Development Rules](#7-screen-development-rules)
8. [Role-Based UI Rules](#8-role-based-ui-rules)
9. [SCSS Styling Rules](#9-scss-styling-rules)
10. [Table Handling Standards](#10-table-handling-standards)
11. [Form Standards](#11-form-standards)
12. [Naming Conventions](#12-naming-conventions)
13. [Code Quality Rules](#13-code-quality-rules)
14. [What NOT To Do](#14-what-not-to-do)

---

## 1. Design Principles

### 1.1 Consistency First
- Every screen must feel like it belongs to the same product.
- Use the same card pattern, header pattern, filter pattern, and table pattern across ALL modules.
- Never invent a new layout pattern for a single screen — extend or reuse existing ones.

### 1.2 Content Hierarchy
Every screen follows this hierarchy:
```
Page Header (title + actions)
  └── Summary Cards / KPIs  (optional — use when meaningful metrics exist)
      └── Filters / Search Bar
          └── Data Layer (Table or Card Grid)
              └── Empty State / Loading State
```

### 1.3 Clarity over Decoration
- No decorative gradients, excessive shadows, or animated backgrounds in production screens.
- Use color purposefully: green = success/positive, red = error/danger, yellow = warning/pending, indigo = primary/action, blue = info.
- Every UI element must serve the user, not the designer.

### 1.4 Responsive Behavior
- Sidebar collapses at ≤768px (handled by existing Sidebar component).
- Content area uses MUI `sx` responsive breakpoints: `xs`, `sm`, `md`, `lg`.
- Tables become horizontally scrollable on small screens.
- Cards go from 4-column → 2-column → 1-column on smaller screens.

### 1.5 Accessibility
- Every interactive element needs `aria-label` when there is no visible text label.
- Color alone must never convey meaning — pair color with text or icon.
- Form inputs must have associated labels (not just placeholders).
- Focus rings must be visible (do not `outline: none` without a replacement).

---

## 2. Design Tokens

All tokens are defined as CSS custom properties in `src/index.scss`. **Never hardcode a hex color value directly in a component.** Always reference a token.

### 2.1 Color Tokens (CSS Variables)

```scss
// Primitives
--primary: #4F46E5;          // Main brand / CTA
--light-primary: #625af9;    // Hover state for primary

// Surfaces
--bg: #F8FAFC;               // Page background
--surface: #FFFFFF;          // Card / panel background

// Text
--text: #0F172A;             // Primary body text
--text-secondary: #64748B;   // Captions, labels, secondary info

// Borders & States
--border: #E2E8F0;           // Dividers, card borders
--hover: #F1F5F9;            // Hover backgrounds (non-primary)

// Status Semantic Colors (via Chip component)
// Success (green):  --chip-completed-*
// Danger (red):     --chip-danger-*
// Warning (yellow): --chip-yellow-*
// Info (blue):      --chip-info-*
// Primary (indigo): --chip-primary-*
```

### 2.2 Elevation / Shadow
Use MUI `elevation` prop on `Card`:
- `elevation={0}` + `variant="outlined"` → default card (most common)
- `elevation={2}` + `variant="elevation"` → floating card (dashboard metrics)
- Never manually write `box-shadow` values in component code.

### 2.3 Border Radius
- Cards, modals, panels: `8px` (MUI `shape.borderRadius`)
- Chips: `12px` (md) or `999px` (lg / pill)
- Buttons: `8px`
- Input fields: `8px`
- Icon containers: `10px`
- Avatars: `50%` (circular)

---

## 3. Typography System

**Font:** Poppins (all weights 100–900 imported)  
**Wrapper:** Use the existing `Typography` component — NEVER use `<p>`, `<span>`, `<h1>` etc. directly for text that will be styled.

### 3.1 Size Scale

| Token | CSS size | Usage |
|-------|----------|-------|
| `xs`  | 11px     | Timestamps, micro labels |
| `sm`  | 12px     | Captions, chip labels, helper text |
| `md`  | 14px     | Body text, table cells, form labels |
| `lg`  | 16px     | Sub-headings, card titles |
| `xl`  | 20px     | Metric values, KPI numbers |
| `2xl` | 24px     | Page section headers |
| `3xl` | 30px+    | Hero stats only |

### 3.2 Weight Scale

| Token      | CSS weight | Usage |
|------------|------------|-------|
| `regular`  | 400        | Body copy, descriptions |
| `medium`   | 500        | Labels, nav items, secondary headings |
| `semibold` | 600        | Card titles, table column headers |
| `bold`     | 700        | Metric values, KPIs, page titles |

### 3.3 Color Tokens for Typography

| Token      | Maps to | Usage |
|------------|---------|-------|
| `value`    | `--text`           | Primary values, headings |
| `label`    | `--text-secondary` | Secondary labels |
| `approved` | `#16a34a` (green)  | Positive deltas, success |
| `default`  | Inherits           | Use when wrapping colored containers |

```jsx
// CORRECT
<Typography as="div" size="lg" weight="semibold" color="value">
  1,248 Students
</Typography>

// WRONG — never hardcode
<p style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
  1,248 Students
</p>
```

---

## 4. Spacing System

Use MUI `sx` prop `gap`, `p`, `m` values. These map to `8px` increments.

| MUI value | Pixels |
|-----------|--------|
| 0.5       | 4px    |
| 1         | 8px    |
| 1.5       | 12px   |
| 2         | 16px   |
| 2.5       | 20px   |
| 3         | 24px   |
| 4         | 32px   |

**Page-level padding:** `p: 3` (24px all sides) — applied inside `layout__content`  
**Card internal padding:** MUI CardContent default (16px) — do not override.  
**Section gaps:** `gap: 2` (16px) between cards, `mt: 3` (24px) between sections.

---

## 5. Component Guidelines

### 5.1 Existing Components — Use First, Create Second

Before building any new component, check if one of these already exists:

| Need | Component | Path |
|------|-----------|------|
| Text display | `Typography` | `src/components/Typography` |
| Card container | `Card` | `src/components/Card` |
| Status badge | `ChipComponent` | `src/components/Chips` |
| Data table | Table (MUI DataGrid wrapper) | `src/components/table` |
| Tab navigation | Tabs | `src/components/tabs` |
| Text input | Input | `src/components/Form/Input` |
| Dropdown select | `CustomListInput` | `src/components/Form/Select` |
| Multi-line text | TextArea | `src/components/Form/TextArea` |
| Date picker | Calendar | `src/components/Form/Calender` |
| Action button | Button | `src/components/Form/Button` |
| Modal / drawer | Popup | `src/components/Popup` |
| User avatar | Avatar | `src/components/Avatar` |
| Progress bar | ProgressBar | `src/components/progressBar` |

### 5.2 When to Create a New Component

Create a new component ONLY when:
1. It would be reused across **3 or more** different pages/modules.
2. It is a complex composition that, if inlined, would make a page > 200 lines.
3. There is truly no existing component that covers the use case.

**Do NOT create components for:**
- One-off layout sections on a single page.
- Simple wrappers around a single MUI component.

### 5.3 Card Layouts

The `Card` component supports three layouts — use the right one:

| Layout | When to use |
|--------|-------------|
| `"stat"` | Stacked title → big number → subtitle (sidebar-like stats) |
| `"metric"` | Header row (title + actions) → value → children (most dashboard cards) |
| `"list"` | Horizontal: leading icon/avatar → main content → trailing action |

```jsx
// KPI summary card
<Card layout="metric" variant="elevation" elevation={2}
  title="Total Students" value="1,248"
  actions={<ChipComponent label="+12%" colorScheme="completed" size="sm" />}
/>

// List row card
<Card layout="list"
  leading={<Avatar />}
  title="Rahul Sharma"
  chips={[{ label: "Grade 8A", colorScheme: "info" }]}
  trailing={<Button>View</Button>}
/>
```

### 5.4 Chip / Status Badge Usage

Always use `ChipComponent` for status indicators. Map statuses to color schemes:

| Status | `colorScheme` |
|--------|---------------|
| Active / Enrolled / Paid / Success | `"completed"` |
| Pending / Under Review / Draft | `"yellow"` |
| Inactive / Rejected / Overdue | `"danger"` |
| Scheduled / Interview / In-Progress | `"info"` |
| New Application / Default action | `"primary"` |
| Muted / unclassified | `"muted"` |

```jsx
// CORRECT — semantic color
<ChipComponent label="Enrolled" colorScheme="completed" size="sm" rounded="md" />
<ChipComponent label="Pending" colorScheme="yellow" size="sm" rounded="md" />

// WRONG — never build custom colored spans
<span style={{ background: 'green', color: 'white', borderRadius: 4 }}>Enrolled</span>
```

### 5.5 Icon Usage

- Use **Lucide React** for all feature/navigation icons.
- Use **@mui/icons-material** only for MUI-native components (DataGrid actions, dark/light toggle).
- Icon size: `20px` in navigation, `18px` in buttons, `16px` in chips/inline.
- Wrap icons in a colored container box for activity feeds / stat decorations:

```jsx
<Box sx={{
  width: 40, height: 40, borderRadius: '10px',
  bgcolor: '#DCFCE7', color: '#15803D',
  display: 'flex', alignItems: 'center', justifyContent: 'center'
}}>
  <CheckCircle size={20} />
</Box>
```

---

## 6. Sidebar Rules

### 6.1 The Sidebar is Sacred — Never Replace It

The existing `src/components/Sidebar/index.jsx` is the **single source of navigation truth**. It must never be:
- Replaced by a Stitch/Figma/HTML-generated sidebar.
- Restructured or refactored without explicit team approval.
- Duplicated anywhere in the codebase.

### 6.2 How to Add a New Top-Level Module

Edit **only** `src/helpers/sidebarItems.js`:

```js
// Top-level link (no sub-items)
{
  name: "Library",
  icon: BookOpen,        // Lucide icon component
  href: "/library",
}
```

Then add the corresponding route in `src/App.jsx`:
```jsx
<Route path="/library" element={<Library />} />
```

### 6.3 How to Add a Submodule Under an Existing Module

Edit `src/helpers/sidebarItems.js` — add to the `subItems` array:
```js
{
  name: "Academics",
  icon: Users,
  href: "/students",
  subItems: [
    { name: "Student Management", icon: UserCheck, href: "/student-management" },
    { name: "Attendance", icon: ClipboardList, href: "/student-attendence" },
    { name: "Grades", icon: BookOpen, href: "/student-grades" },
    // NEW — add here:
    { name: "Timetable", icon: Calendar, href: "/timetable" },
  ],
}
```

Then add the route and create the page at `src/pages/Academics/Timetable/index.jsx`.

### 6.4 Sidebar Navigation State

- The Sidebar tracks active routes via `NavLink` with `isActive` — no extra global state needed.
- Sections auto-expand when a child route is active.
- The branch selector in the sidebar controls the active branch context — this will eventually drive API queries.

### 6.5 What NOT to Do with the Sidebar

- Do NOT put "quick action" buttons inside the sidebar.
- Do NOT change the color or icon of an existing menu item unilaterally.
- Do NOT add more than 3 levels of nesting (max: module → submodule).

---

## 7. Screen Development Rules

### 7.1 Every New Screen Must Follow This Structure

```
src/pages/
  ModuleName/
    index.jsx           ← Main entry, only orchestrates layout + state
    styles.scss         ← Module-specific SCSS
    components/
      ModuleHeader.jsx  ← Page header with title + action buttons (optional if using shared PageHeader)
      SomeFeature.jsx   ← Sub-features / tabs
      AnotherFeature/
        index.jsx
        styles.scss
```

### 7.2 Mandatory Page Sections

Every feature page MUST include:

#### A. Page Header
```jsx
// Structure: Title (left) + Action buttons (right)
<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
  <Box>
    <Typography as="h1" size="2xl" weight="bold" color="value">
      Fee Management
    </Typography>
    <Typography as="p" size="md" weight="regular" color="label">
      Track and manage student fee collections
    </Typography>
  </Box>
  <Box sx={{ display: 'flex', gap: 1.5 }}>
    <Button variant="outlined">Export CSV</Button>
    <Button variant="contained">+ Add Record</Button>
  </Box>
</Box>
```

#### B. Summary Cards Row (when applicable)
- Use `Card layout="metric"` for KPIs.
- Grid: 4 cards on `lg`, 2 on `sm`, 1 on `xs`.
- Each card shows: metric name, primary value, trend chip.

#### C. Filters Section
```jsx
<Box sx={{ display: 'flex', gap: 2, mb: 2.5, flexWrap: 'wrap', alignItems: 'center' }}>
  <Input placeholder="Search by name, ID..." sx={{ maxWidth: 320 }} />
  <CustomListInput type="select" singleSelect options={statusOptions} placeholder="Status" />
  <CustomListInput type="select" singleSelect options={classOptions} placeholder="Class" />
  <Button variant="outlined" size="small">Clear Filters</Button>
</Box>
```

#### D. Data Layer — Table View
Use the existing `Table` component (MUI DataGrid wrapper). Required features:
- Loading state: pass `loading={isLoading}` prop.
- Empty state: custom `noRowsOverlay` component with icon + message.
- Pagination: `pageSize` defaults to 10, options [10, 25, 50].
- Column definitions: typed, with `renderCell` for status chips and action buttons.

#### E. Empty State (Required when table can be empty)
```jsx
// Inside table's noRowsOverlay:
<Box sx={{ display:'flex', flexDirection:'column', alignItems:'center', gap: 1.5, py: 6 }}>
  <FileSearch size={48} color="var(--border)" />
  <Typography size="lg" weight="semibold" color="label">No records found</Typography>
  <Typography size="md" color="label">Try adjusting your filters or add a new entry.</Typography>
</Box>
```

#### F. Loading State (Required for async data)
- Use MUI `Skeleton` for initial content load.
- Pass `loading` prop to Table component for row shimmer.
- Show `CircularProgress` for modal/action loading states.

### 7.3 Tab-Based Screens
For modules with multiple sub-views (Fee Management, Attendance, etc.):
- Use the existing `Tabs` component from `src/components/tabs`.
- Each tab renders a separate component — not conditional JSX blocks inline.
- Tab names must match the sidebar sub-item names where applicable.

### 7.4 Wizard Screens (Multi-step Forms)
Follow the existing Admissions pattern:
- Step indicator at the top (not MUI Stepper — custom step bar already exists in admissions).
- One `index.jsx` controls `currentStep` state and renders the correct step component.
- Each step receives `initialValues`, `onNext`, and `onPrevious` props.
- Final step shows a Review screen; post-submission shows a SuccessPage.
- All steps are stored as components inside `pages/ModuleName/components/`.

### 7.5 Detail / Edit Popups
Use the existing `Popup` component from `src/components/Popup`. Never open a new browser route for record detail — use a slide-over or modal.

---

## 8. Role-Based UI Rules

### 8.1 Available Roles

```js
// src/helpers/roles.js  (create this file)
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  BRANCH_ADMIN: 'branch_admin',
  PRINCIPAL: 'principal',
  TEACHER: 'teacher',
  ACCOUNTANT: 'accountant',
  PARENT: 'parent',
  STUDENT: 'student',
};
```

### 8.2 The `useRole` Hook (Mock-Ready Pattern)

```js
// src/hooks/useRole.js
// Currently returns mock data — replace with auth context when backend is ready
export function useRole() {
  // TODO: replace with real auth context
  const role = localStorage.getItem('mock_role') ?? 'branch_admin';
  return {
    role,
    isSuperAdmin: role === 'super_admin',
    isBranchAdmin: role === 'branch_admin',
    isTeacher: role === 'teacher',
    isAccountant: role === 'accountant',
    isParent: role === 'parent',
    isStudent: role === 'student',
    can: (permission) => hasPermission(role, permission),
  };
}
```

### 8.3 The `RoleGate` Component (Create This)

```jsx
// src/components/RoleGate/index.jsx
import { useRole } from '../../hooks/useRole';

export default function RoleGate({ allowedRoles, fallback = null, children }) {
  const { role } = useRole();
  if (!allowedRoles.includes(role)) return fallback;
  return children;
}
```

### 8.4 How to Apply Role Gates

```jsx
// Hide "Add Student" button from teachers and parents
<RoleGate allowedRoles={['super_admin', 'branch_admin', 'principal']}>
  <Button variant="contained">+ Admit Student</Button>
</RoleGate>

// Show different views by role
<RoleGate allowedRoles={['accountant', 'branch_admin', 'super_admin']}>
  <FinancialServicesModule />
</RoleGate>

// Show readonly badge to teachers
<RoleGate allowedRoles={['teacher']} fallback={<ChipComponent label="View Only" colorScheme="muted" />}>
  <Button variant="contained">Edit</Button>
</RoleGate>
```

### 8.5 Sidebar Visibility by Role

Add an optional `roles` array to sidebar items:
```js
// sidebarItems.js
{
  name: "Financial Services",
  icon: DollarSign,
  href: "/financial",
  roles: ['super_admin', 'branch_admin', 'accountant'],  // Only these see this item
  subItems: [...]
}
```

The Sidebar component should filter items based on the current user's role.

### 8.6 Rules for Role-Based Implementation

1. Never hard-code role checks inline in 3+ places — extract to `useRole().can()`.
2. UI hiding does NOT replace API authorization — the backend enforces true access control.
3. Use `RoleGate` for sections/buttons; use `useRole()` in hooks for data filtering.
4. All role gates must have a `fallback` prop for graceful degradation.

---

## 9. SCSS Styling Rules

### 9.1 File Organization
```
src/
  index.scss               → Global variables, resets, font imports
  components/
    ComponentName/
      index.jsx
      styles.scss          → Component-specific styles (BEM)
  pages/
    ModuleName/
      styles.scss          → Page-level styles
      components/
        SubComponent/
          styles.scss
```

### 9.2 BEM Naming Convention

```scss
// Block
.module-page { ... }

// Element
.module-page__header { ... }
.module-page__table { ... }
.module-page__filter-bar { ... }

// Modifier
.module-page__card--highlighted { ... }
.module-page__row--selected { ... }
```

### 9.3 CSS Variables in SCSS

Always use CSS variables for colors — never hardcode:
```scss
// CORRECT
.my-card {
  background-color: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);

  &:hover {
    background-color: var(--hover);
  }
}

// WRONG
.my-card {
  background-color: #ffffff;     // hardcoded
  border: 1px solid #E2E8F0;    // hardcoded
}
```

### 9.4 Avoid Inline Styles
- **Acceptable**: One-off layout tweaks in `sx` prop (MUI) that are truly unique to one instance.
- **Not acceptable**: `style={{ color: '#4F46E5', fontSize: '14px', ... }}` — put in SCSS or use `Typography`.
- **Rule**: If the same `style` prop values appear in more than one component, extract to SCSS or a component.

### 9.5 Responsive Breakpoints
Use MUI breakpoints in `sx` props for responsive behavior:
```jsx
// Responsive grid
sx={{
  display: 'grid',
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'repeat(2, 1fr)',
    lg: 'repeat(4, 1fr)',
  },
  gap: 2,
}}
```

Use SCSS media queries for component-level responsive behavior:
```scss
.module-page__filter-bar {
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
}
```

### 9.6 Dark Mode Support
All color properties MUST use CSS variables (never hardcoded hex) so dark mode works automatically. The `.dark` class on `<html>` overrides all `--variable` values in `src/index.scss`.

```scss
// This works in both light and dark automatically:
.status-bar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
```

---

## 10. Table Handling Standards

### 10.1 Standard Column Definition Pattern

```js
const columns = [
  {
    field: 'id',
    headerName: 'Application ID',
    width: 140,
    renderCell: ({ value }) => (
      <Typography size="sm" weight="medium" color="label">{value}</Typography>
    ),
  },
  {
    field: 'name',
    headerName: 'Student Name',
    flex: 1,
    minWidth: 180,
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 140,
    renderCell: ({ value }) => (
      <ChipComponent
        label={value}
        colorScheme={STATUS_COLOR_MAP[value] ?? 'muted'}
        size="sm"
        rounded="md"
      />
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 120,
    sortable: false,
    renderCell: ({ row }) => (
      <Button size="small" variant="outlined" onClick={() => handleView(row)}>
        View
      </Button>
    ),
  },
];
```

### 10.2 Required Table Features

| Feature | Implementation |
|---------|----------------|
| Loading state | `loading={isLoading}` prop on Table component |
| Empty state | `noRowsOverlay` slot with icon + message |
| Pagination | `pageSize={10}`, `pageSizeOptions={[10, 25, 50]}` |
| Row hover | MUI DataGrid default — do not override |
| Selection | `checkboxSelection` only when bulk actions are available |
| Export CSV | Use `GridToolbarExport` or custom handler at page level |

### 10.3 Table Toolbar Pattern
```jsx
<Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
  <Typography size="lg" weight="semibold" color="value">
    248 Applications
  </Typography>
  <Box sx={{ display: 'flex', gap: 1 }}>
    <Button variant="outlined" size="small" startIcon={<Filter size={16} />}>
      Filter
    </Button>
    <Button variant="outlined" size="small" startIcon={<Download size={16} />}>
      Export CSV
    </Button>
  </Box>
</Box>
```

---

## 11. Form Standards

### 11.1 Input Labeling
- Every form input MUST have a visible label (not just a placeholder).
- Required fields must be marked with an asterisk: `label="First Name *"`.
- Helper text for complex fields: use `helperText` prop.

### 11.2 Form Layout
- Single-column forms: max-width 600px.
- Two-column forms: use MUI Grid or CSS Grid `repeat(2, 1fr)`.
- Form sections should be separated by a divider with a section label.

### 11.3 Validation Rules
- Use Zod schemas for validation (when React Hook Form is introduced).
- Show validation errors inline below the field (not as a toast at the top).
- Disable the submit button only after a failed submission attempt — not before user interaction.

### 11.4 Wizard / Multi-step Forms
- Show step progress at the top (custom step indicator, NOT MUI Stepper).
- "Next" button validates only the current step's fields.
- "Save Draft" is available on every step.
- Step transitions animate via Framer Motion (`AnimatePresence`).

---

## 12. Naming Conventions

### 12.1 Files & Directories
```
PascalCase/         → Component directories
  index.jsx         → Component entry (always index.jsx)
  styles.scss       → SCSS module

camelCase.js        → Utilities, hooks, helpers
camelCase.json      → Mock data files

UPPER_SNAKE.js      → Constants files (e.g., ROLES.js, PERMISSIONS.js)
```

### 12.2 React Components
```jsx
// PascalCase component names
export default function StudentManagement() {}

// Sub-components within the same file: PascalCase
function StudentRow({ student }) {}
function StudentTable({ students, onSelect }) {}

// Handler functions: handle + action
const handleSubmit = () => {};
const handleRowClick = (row) => {};
const handleStatusChange = (id, status) => {};
```

### 12.3 CSS Classes (BEM)
```scss
// Block = module name (kebab-case)
.fee-management { }

// Element = block__element
.fee-management__header { }
.fee-management__table-toolbar { }

// Modifier = block--modifier or block__element--modifier
.fee-management__row--overdue { }
.fee-management__card--highlighted { }
```

### 12.4 SCSS Variables vs CSS Variables
- Use **CSS custom properties** (`--variable`) for theme-aware values (colors, surfaces).
- Use **SCSS variables** (`$variable`) ONLY for purely static values used within a single component (padding constants, etc.).

---

## 13. Code Quality Rules

### 13.1 Component Size Limit
- If a component file exceeds 250 lines, consider splitting it.
- Each component should have a single, clear responsibility.

### 13.2 Props Interface
```jsx
// Document prop shapes with JSDoc when complex
/**
 * @param {{ id: string, name: string, status: 'active'|'inactive' }} student
 * @param {(id: string) => void} onSelect
 */
function StudentRow({ student, onSelect }) {}
```

### 13.3 No Business Logic in JSX
```jsx
// WRONG — logic inside JSX
<Box>{student.fees.filter(f => f.paid).reduce((a, b) => a + b.amount, 0)}</Box>

// CORRECT — compute above, render below
const totalPaidFees = student.fees
  .filter(f => f.paid)
  .reduce((sum, f) => sum + f.amount, 0);

<Box>{totalPaidFees}</Box>
```

### 13.4 State Management
- **Local state** (`useState`): Form inputs, UI toggles, selected rows.
- **Derived state** (`useMemo`): Filtered/sorted lists, computed totals.
- **Side effects** (`useEffect`): Minimal — primarily for setting page titles and syncing URL params.
- **Global state** (Zustand — when added): Auth session, selected branch, theme.
- **Server state** (TanStack Query — when added): All API data. No manual `useState` for API responses.

### 13.5 Mock Data Pattern
All current mock data lives in `src/data/*.json`. When replacing with API calls:
1. Delete the JSON file reference.
2. Replace with a TanStack Query `useQuery` hook.
3. The UI component structure should NOT need to change.

---

## 14. What NOT To Do

### 14.1 Layout & Sidebar
- ❌ Do NOT replace the existing Sidebar component.
- ❌ Do NOT restructure the `src/` folder hierarchy.
- ❌ Do NOT create a new routing system.
- ❌ Do NOT add a second navigation bar.

### 14.2 Styling
- ❌ Do NOT hardcode hex colors in components.
- ❌ Do NOT use `!important` unless overriding a third-party library.
- ❌ Do NOT write raw CSS in `<style>` tags inside JSX.
- ❌ Do NOT use Tailwind CSS (project uses SCSS + MUI).

### 14.3 Components
- ❌ Do NOT install a new UI component library (project is MUI-based).
- ❌ Do NOT copy-paste HTML from Stitch directly — convert it to React properly.
- ❌ Do NOT create a component for a one-time-use piece of layout.
- ❌ Do NOT use class-based React components.

### 14.4 Data & State
- ❌ Do NOT fetch data inside a component that is not a page-level component.
- ❌ Do NOT use `localStorage` as a data store for application data.
- ❌ Do NOT mutate mock data arrays directly.

### 14.5 Accessibility
- ❌ Do NOT remove focus rings (`outline: none`) without providing an alternative.
- ❌ Do NOT use `<div onClick={...}>` as a button — use `<button>` or MUI `ButtonBase`.
- ❌ Do NOT use color as the ONLY indicator of status.

---

## Appendix: Module Completion Checklist

Use this for every new or refactored module:

```
[ ] Page header with title, subtitle, action buttons
[ ] Summary cards (if metrics apply)
[ ] Search + filter bar
[ ] Data table with columns, sorting, pagination
[ ] Loading state (Skeleton or spinner)
[ ] Empty state (icon + message + CTA)
[ ] Row detail (Popup/slide-over, not new route)
[ ] Role gates applied to sensitive actions
[ ] Dark mode tested
[ ] Mobile (tablet) layout tested
[ ] SCSS uses only CSS variable-based colors
[ ] No hardcoded colors, no inline styles for repeated patterns
[ ] All text via Typography component
[ ] All status badges via ChipComponent
```
