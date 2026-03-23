import React, { useState, useRef, useEffect } from "react";
import { Bell, User, Settings, LogOut, ChevronDown } from "lucide-react";
import "./style.scss";

export default function NavBar({navTitle }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dropdownMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Adjust dropdown position on small screens to prevent cutoff
  useEffect(() => {
    if (isDropdownOpen && dropdownMenuRef.current) {
      const dropdown = dropdownMenuRef.current;
      const rect = dropdown.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      
      // If dropdown extends beyond viewport, adjust position
      if (rect.right > viewportWidth) {
        const overflow = rect.right - viewportWidth;
        dropdown.style.transform = `translateX(-${overflow + 8}px)`;
      } else {
        dropdown.style.transform = 'translateX(0)';
      }
    }
  }, [isDropdownOpen]);

  const user = {
    name: "John Doe",
    email: "john.doe@school.com",
    role: "Admin",
    initials: "JD",
    avatarColor: "#ef4444"
  };

  const notificationCount = 3;

  return (
    <div className="navBar">
      <div className="navBar__container">
        {/* Add spacing for mobile to account for MenuIcon */}
        <div className="navBar__content">
          {navTitle}
        </div>

        {/* Right side: Notifications and User Profile */}
        <div className="navBar__right">
          {/* Notifications */}
          <button className="navBar__notifications" aria-label="Notifications">
            <Bell size={20} />
            {notificationCount > 0 && (
              <span className="navBar__badge">{notificationCount}</span>
            )}
          </button>

          {/* User Profile Dropdown */}
          <div className="navBar__user-menu" ref={dropdownRef}>
            <button
              className="navBar__user-trigger"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              aria-label="User menu"
            >
              <div className="navBar__avatar" style={{ backgroundColor: user.avatarColor }}>
                {user.initials}
              </div>
              <div className="navBar__user-info">
                <span className="navBar__user-name">{user.name}</span>
                <span className="navBar__user-role">{user.role}</span>
              </div>
              <ChevronDown 
                size={16} 
                className={`navBar__chevron ${isDropdownOpen ? 'navBar__chevron--open' : ''}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="navBar__dropdown" ref={dropdownMenuRef}>
                <div className="navBar__dropdown-header">
                  <div className="navBar__dropdown-name">{user.name}</div>
                  <div className="navBar__dropdown-email">{user.email}</div>
                </div>
                <div className="navBar__dropdown-divider"></div>
                <button className="navBar__dropdown-item">
                  <User size={18} />
                  <span>Profile</span>
                </button>
                <button className="navBar__dropdown-item">
                  <Settings size={18} />
                  <span>Settings</span>
                </button>
                <button className="navBar__dropdown-item navBar__dropdown-item--logout">
                  <LogOut size={18} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
// import React from "react";
// import "./style.scss";

// export default function NavBar() {
//   return (
//     <div className="navBar">
//       <div className="navBar__container">NavBar</div>
//     </div>
//   );
// }
