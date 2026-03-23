import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { href, NavLink, useNavigate } from "react-router-dom";
import CustomListInput from "../Form(MUI)/CustomListInput(Select)";
import { SIDEBAR_ITEMS } from "../../helpers/sidebarItems";
import "./style.scss";

const BRANCH_OPTIONS = [
  "Main Campus",
  "North Branch",
  "South Branch",
  "East Branch",
  "West Branch",
  "Central Branch",
];

export default function SideBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [expandedSections, setExpandedSections] = useState([]);

  const navigate = useNavigate();

  const handleAddBranch = (branch) => {
    if (branch && !selectedBranches.includes(branch)) {
      setSelectedBranches([...selectedBranches, branch]);
    }
  };

  const handleRemoveBranch = (index) => {
    setSelectedBranches(selectedBranches.filter((_, i) => i !== index));
  };

  const toggleSection = (sectionName) => {
    setExpandedSections((prev) =>
      prev.includes(sectionName)
        ? prev.filter((item) => item !== sectionName)
        : [...prev, sectionName]
    );
  };

  const isSectionExpanded = (sectionName) => {
    return expandedSections.includes(sectionName);
  };

  // Update CSS variable on root element so NavBar (sibling) can access it
  // CSS variables are only inherited by children, not siblings
  useEffect(() => {
    const sidebarWidth = isSidebarOpen ? 280 : 80;
    document.documentElement.style.setProperty('--sidebar-width', `${sidebarWidth}px`);
  }, [isSidebarOpen]);

  return (
    <motion.div
      className="sidebar"
      animate={{ width: isSidebarOpen ? 280 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="sidebar__container">
        {/* Top section with logo and toggle */}
        <div className="sidebar__header">
          <motion.div
            className="sidebar__logo"
            initial={false}
            animate={{
              opacity: isSidebarOpen ? 1 : 0,
              width: isSidebarOpen ? "auto" : 0,
            }}
            transition={{ duration: 0.2 }}
            onClick={() => navigate("/")}
            style={{
              cursor: isSidebarOpen ? "pointer" : "default",
              pointerEvents: isSidebarOpen ? "auto" : "none", // 🚀 important line
            }}
          >
            Campus360Pro
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="sidebar__toggle"
            style={{ cursor: "pointer" }} // Ensure pointer cursor
          >
            <AnimatePresence mode="wait" initial={false}>
              {isSidebarOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.25 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.25, delay: 0.05 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Branch Selection - Conditionally render */}
        {isSidebarOpen && (
          <motion.div
            className="sidebar__branch-section"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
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
          </motion.div>
        )}

        {/* Navigation */}
        <nav className="sidebar__nav">
          {SIDEBAR_ITEMS.map((item) => (
            <div key={item.href} className="sidebar__section">
              {item.subItems ? (
                // Section with dropdown
                <div className="sidebar__dropdown">
                  <motion.button
                    className={`sidebar__item sidebar__dropdown-header ${
                      isSectionExpanded(item.name)
                        ? "sidebar__dropdown-header--expanded"
                        : ""
                    }`}
                    onClick={() => toggleSection(item.name)}
                    whileHover={{ backgroundColor: "rgba(239, 68, 68, 0.08)" }}
                    style={{ cursor: "pointer" }} // Ensure pointer cursor
                  >
                    <item.icon
                      size={20}
                      style={{ color: item.color }}
                      className="sidebar__icon"
                    />
                    <AnimatePresence>
                      {isSidebarOpen && (
                        <motion.span
                          className="sidebar__text"
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.2, delay: 0.1 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <AnimatePresence>
                      {isSidebarOpen && (
                        <motion.div
                          className="sidebar__chevron"
                          animate={{
                            rotate: isSectionExpanded(item.name) ? 0 : -90,
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown size={16} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <AnimatePresence>
                    {isSidebarOpen && isSectionExpanded(item.name) && (
                      <motion.div
                        className="sidebar__subitems"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.subItems.map((subItem) => (
                          <NavLink
                            to={subItem.href}
                            key={subItem.href}
                            className="sidebar__link"
                          >
                            {({ isActive }) => (
                              <motion.div
                                className={`sidebar__item sidebar__subitem ${
                                  isActive ? "sidebar__item--active" : ""
                                }`}
                                whileHover={{
                                  backgroundColor: "rgba(239, 68, 68, 0.05)",
                                }}
                                style={{ cursor: "pointer" }} // Ensure pointer cursor
                              >
                                <subItem.icon
                                  size={16}
                                  style={{ color: item.color }}
                                  className="sidebar__icon"
                                />
                                <span className="sidebar__text sidebar__subitem-text">
                                  {subItem.name}
                                </span>
                              </motion.div>
                            )}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                // Regular menu item
                <NavLink to={item.href} className="sidebar__link">
                  {({ isActive }) => (
                    <motion.div
                      className={`sidebar__item ${
                        isActive ? "sidebar__item--active" : ""
                      }`}
                      style={{ cursor: "pointer" }} // Ensure pointer cursor
                    >
                      <item.icon
                        size={20}
                        style={{ color: item.color }}
                        className="sidebar__icon"
                      />
                      <AnimatePresence>
                        {isSidebarOpen && (
                          <motion.span
                            className="sidebar__text"
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                          >
                            {item.name}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}