import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import CustomListInput from "../Form/Select";
import { SIDEBAR_ITEMS } from "../../helpers/sidebarItems";
import "./styles.scss";

const BRANCH_OPTIONS = [
  "Main Campus",
  "North Branch",
  "South Branch",
  "East Branch",
  "West Branch",
  "Central Branch",
];

export default function Sidebar() {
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
        : [...prev, sectionName],
    );
  };

  const isSectionExpanded = (sectionName) =>
    expandedSections.includes(sectionName);

  useEffect(() => {
    const sidebarWidth = isSidebarOpen ? 280 : 80;
    document.documentElement.style.setProperty(
      "--sidebar-width",
      `${sidebarWidth}px`,
    );
  }, [isSidebarOpen]);

  const sidebarStateClass = isSidebarOpen ? "sidebar--open" : "sidebar--collapsed";

  return (
    <motion.div
      className={`sidebar ${sidebarStateClass}`}
      animate={{ width: isSidebarOpen ? 280 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="sidebar__container">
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
              pointerEvents: isSidebarOpen ? "auto" : "none",
            }}
          >
            Campus360Pro
          </motion.div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="sidebar__toggle"
            aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isSidebarOpen ? (
                <motion.span
                  key="close"
                  className="sidebar__toggle-icon"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.25 }}
                >
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  className="sidebar__toggle-icon"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.25, delay: 0.05 }}
                >
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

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

        <nav className="sidebar__nav">
          {SIDEBAR_ITEMS.map((item) => {
            const ItemIcon = item.icon;

            return (
              <div key={item.name} className="sidebar__section">
                {item.subItems ? (
                  <div className="sidebar__dropdown">
                    <button
                      type="button"
                      className={`sidebar__item sidebar__dropdown-header ${
                        isSectionExpanded(item.name)
                          ? "sidebar__dropdown-header--expanded"
                          : ""
                      }`}
                      onClick={() => toggleSection(item.name)}
                    >
                      {!isSidebarOpen && (
                        <ItemIcon
                          size={20}
                          className="sidebar__icon"
                          aria-hidden
                        />
                      )}
                      {isSidebarOpen && (
                        <span className="sidebar__text sidebar__dropdown-label">
                          {item.name}
                        </span>
                      )}
                      {isSidebarOpen && (
                        <span
                          className="sidebar__chevron"
                          aria-hidden
                          style={{
                            transform: isSectionExpanded(item.name)
                              ? "rotate(0deg)"
                              : "rotate(-90deg)",
                            transition: "transform 0.2s ease",
                          }}
                        >
                          <ChevronDown size={16} />
                        </span>
                      )}
                    </button>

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
                              className={({ isActive }) =>
                                `sidebar__link${isActive ? " sidebar__link--active" : ""}`
                              }
                            >
                              <div className="sidebar__item sidebar__subitem">
                                <span className="sidebar__text sidebar__subitem-text">
                                  {subItem.name}
                                </span>
                              </div>
                            </NavLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    className={({ isActive }) =>
                      `sidebar__link${isActive ? " sidebar__link--active" : ""}`
                    }
                  >
                    <div className="sidebar__item">
                      {!isSidebarOpen && (
                        <ItemIcon
                          size={20}
                          className="sidebar__icon"
                          aria-hidden
                        />
                      )}
                      {isSidebarOpen && (
                        <span className="sidebar__text">{item.name}</span>
                      )}
                    </div>
                  </NavLink>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </motion.div>
  );
}
