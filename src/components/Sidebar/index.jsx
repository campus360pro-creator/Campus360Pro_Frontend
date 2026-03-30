import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Popover,
  Tooltip,
} from "@mui/material";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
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

function pathMatches(basePath, currentPath) {
  if (!basePath) return false;
  return (
    currentPath === basePath || currentPath.startsWith(`${basePath}/`)
  );
}

function sectionHasActiveChild(item, pathname) {
  if (!item.subItems?.length) return false;
  return item.subItems.some((sub) => pathMatches(sub.href, pathname));
}

/** Tooltip for collapsed top-level links; optional parentName (or parent) prefixes the label. */
function sidebarLeafTooltip(item) {
  const parent = item.parentName ?? item.parent;
  return parent ? `${parent} · ${item.name}` : item.name;
}

function sidebarSubItemTooltip(sectionItem, subItem) {
  return `${sectionItem.name} — ${subItem.name}`;
}

export default function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [expandedSections, setExpandedSections] = useState([]);
  const [popover, setPopover] = useState({
    anchorEl: null,
    item: null,
  });

  const navigate = useNavigate();
  const location = useLocation();

  const closePopover = useCallback(() => {
    setPopover({ anchorEl: null, item: null });
  }, []);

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

  useEffect(() => {
    if (isSidebarOpen) closePopover();
  }, [isSidebarOpen, closePopover]);

  useEffect(() => {
    closePopover();
  }, [location.pathname, closePopover]);

  const sidebarStateClass = isSidebarOpen ? "sidebar--open" : "sidebar--collapsed";

  const handleCollapsedSectionClick = (event, item) => {
    if (popover.item?.name === item.name && popover.anchorEl) {
      closePopover();
      return;
    }
    setPopover({ anchorEl: event.currentTarget, item });
  };

  const handleExpandSidebarToggle = () => {
    setIsSidebarOpen((prev) => !prev);
    closePopover();
  };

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
            onClick={handleExpandSidebarToggle}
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
            const childActive =
              item.subItems &&
              sectionHasActiveChild(item, location.pathname);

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
                      } ${
                        !isSidebarOpen && childActive
                          ? "sidebar__dropdown-header--child-active"
                          : ""
                      } ${
                        !isSidebarOpen &&
                        popover.item?.name === item.name &&
                        popover.anchorEl
                          ? "sidebar__dropdown-header--popover-open"
                          : ""
                      }`}
                      aria-expanded={
                        !isSidebarOpen
                          ? Boolean(
                              popover.item?.name === item.name &&
                                popover.anchorEl,
                            )
                          : isSectionExpanded(item.name)
                      }
                      aria-haspopup={!isSidebarOpen ? "true" : undefined}
                      onClick={(e) => {
                        if (!isSidebarOpen) {
                          handleCollapsedSectionClick(e, item);
                        } else {
                          toggleSection(item.name);
                        }
                      }}
                    >
                      {!isSidebarOpen && (
                        <Tooltip
                          title={item.name}
                          arrow
                          placement="right"
                        >
                          <span className="sidebar__tooltip-icon-wrap">
                            <ItemIcon
                              size={20}
                              className="sidebar__icon"
                              aria-hidden
                            />
                          </span>
                        </Tooltip>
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
                            <Tooltip
                              key={subItem.href}
                              title={sidebarSubItemTooltip(item, subItem)}
                              arrow
                              placement="right"
                            >
                              <span className="sidebar__tooltip-row-wrap">
                                <NavLink
                                  to={subItem.href}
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
                              </span>
                            </Tooltip>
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
                      <Tooltip title={item.name} arrow placement="right">
                          <ItemIcon
                          size={20}
                          className="sidebar__icon"
                          aria-hidden
                        />
                      </Tooltip>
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

      <Popover
        open={Boolean(popover.anchorEl && popover.item?.subItems?.length)}
        anchorEl={popover.anchorEl}
        onClose={closePopover}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        disableRestoreFocus
        hideBackdrop
        slotProps={{
          root: {
            sx: {
              pointerEvents: "none",
            },
          },
          paper: {
            className: "sidebar__popover-paper",
            elevation: 8,
            sx: {
              pointerEvents: "auto",
              mt: -0.5,
              ml: 1.5,
              borderRadius: "10px",
              overflow: "hidden",
              width: 260,
              maxHeight: 420,
              bgcolor: "var(--surface)",
              color: "var(--text)",
              border: "1px solid var(--border)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
            },
          },
        }}
      >
        {popover.item && (
          <Box>
            <Box className="sidebar__popover-title">
              <ListItemText
                primary={popover.item.name}
                primaryTypographyProps={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              />
            </Box>
            <Box className="sidebar__popover-scroll">
              <List disablePadding>
                {popover.item.subItems?.map((subItem) => {
                  const isSubActive = pathMatches(
                    subItem.href,
                    location.pathname,
                  );
                  return (
                    <ListItemButton
                      key={subItem.href}
                      component={NavLink}
                      to={subItem.href}
                      className="sidebar__popover-item"
                      title={sidebarSubItemTooltip(popover.item, subItem)}
                      selected={isSubActive}
                      onClick={closePopover}
                      sx={{
                        py: 1.3,
                        px: 2,
                        color: "var(--text)",
                        "&.Mui-selected": {
                          backgroundColor: "var(--sidebar-nav-active-bg)",
                          borderLeft: "3px solid var(--primary)",
                          "&:hover": {
                            backgroundColor: "var(--sidebar-nav-active-bg)",
                          },
                        },
                      }}
                    >
                      <ListItemText
                        primary={subItem.name}
                        primaryTypographyProps={{
                          fontSize: 14,
                          fontWeight: isSubActive ? 600 : 400,
                          color: "inherit",
                        }}
                      />
                    </ListItemButton>
                  );
                })}
              </List>
            </Box>
          </Box>
        )}
      </Popover>
    </motion.div>
  );
}
