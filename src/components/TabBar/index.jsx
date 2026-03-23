import { NavLink, useLocation } from "react-router-dom";
import "./style.scss";

const TabBar = ({ tabs = [] }) => {
  const location = useLocation();
  const defaultTabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'students', label: 'Students' },
    { id: 'payments', label: 'Payments' },
    { id: 'reports', label: 'Reports' },
  ];

  const tabList = tabs.length > 0 ? tabs : defaultTabs;

  // Check if we're on the exact parent route (index route)
  // Matches /fee-management, /salary-management, /financial-reports, /student-attendence, or /student-grades
  const isIndexRoute = /\/fee-management\/?$/.test(location.pathname) || 
                       /\/salary-management\/?$/.test(location.pathname) ||
                       /\/financial-reports\/?$/.test(location.pathname) ||
                       /\/student-attendence\/?$/.test(location.pathname) ||
                       /\/student-grades\/?$/.test(location.pathname);

  return (
    <nav className="nav-tabs">
      {tabList.map((tab, index) => {
        const isFirstTab = index === 0;
        // First tab is active if we're on index route OR if NavLink matches
        const shouldBeActive = ({ isActive }) => {
          if (isFirstTab && isIndexRoute) return true;
          return isActive;
        };

        return (
          <NavLink
            key={tab.id}
            to={tab.id}
            end={isFirstTab}
            className={({ isActive }) =>
              `nav-tabs__item ${shouldBeActive({ isActive }) ? "nav-tabs__item--active" : ""}`
            }
          >
            {tab.label}
          </NavLink>
        );
      })}
    </nav>
  );
};

export default TabBar;

// before outlet
// import "./style.scss"

// const TabBar = ({ activeTab, onTabChange, tabs = [] }) => {
//   const defaultTabs = [
//     { id: 'overview', label: 'Overview' },
//     { id: 'students', label: 'Students' },
//     { id: 'payments', label: 'Payments' },
//     { id: 'reports', label: 'Reports' },
//     // { id: 'analytics', label: 'Analytics' },
//     // { id: 'settings', label: 'Settings' },
//   ];

//   const tabList = tabs.length > 0 ? tabs : defaultTabs;

//   return (
//     <nav className="nav-tabs">
//       {tabList.map(tab => (
//         <button
//           key={tab.id}
//           className={`nav-tabs__item ${activeTab === tab.id ? 'nav-tabs__item--active' : ''}`}
//           onClick={() => onTabChange(tab.id)}
//         >
//           {tab.label}
//         </button>
//       ))}
//       </nav>
//   );
// };
// export default TabBar;
// // import React from "react";
// // import "./style.scss"
// // export default function Tabs({ tabs = [], active, onChange }) {
// //   return (
// //     <div className="fee-tabs" role="tablist">
// //       {tabs.map((tab) => (
// //         <button
// //           key={tab.key}
// //           className={`fee-tabs__tab ${active === tab.key ? "fee-tabs__tab--active" : ""}`}
// //           onClick={() => onChange?.(tab.key)}
// //           role="tab"
// //           aria-selected={active === tab.key}
// //         >
// //           {tab.label}
// //         </button>
// //       ))}
// //     </div>
// //   );
// // }


