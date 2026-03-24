import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  FaBell,
  FaBars,
  FaChevronDown,
  FaTachometerAlt,
  FaUsers,
  FaChartLine,
  FaFileInvoice,
  FaMoneyBill,
  FaProjectDiagram,
  FaTasks,
  FaUserTie,
  FaClock,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaList,
  FaClipboardList,
  FaFileAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import "../assets/styles/Dashboard.css";

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard Overview", path: "/", icon: <FaTachometerAlt /> },
    { name: "Clients", path: "/clients", icon: <FaUsers /> },
    { name: "Sales", path: "/sales", icon: <FaChartLine /> },
    { name: "Invoices", path: "/invoices", icon: <FaFileInvoice /> },
    { name: "Payments", path: "/payments", icon: <FaMoneyBill /> },
    { name: "Projects", path: "/projects", icon: <FaProjectDiagram /> },
    { name: "Tasks", path: "/tasks", icon: <FaTasks /> },
    { name: "Employees", path: "/employees", icon: <FaUserTie /> },
    { name: "Attendance", path: "/attendance", icon: <FaClock /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
    { name: "Analytics", path: "/analytics", icon: <FaChartBar /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
    { name: "Logout", path: "/logout", icon: <FaSignOutAlt /> },
  ];

  const submenuItems = [
    { name: "Leads", path: "/leads", icon: <FaList /> },
    { name: "Deals", path: "/deals", icon: <FaFileAlt /> },
    { name: "Renewal", path: "/renewal", icon: <FaClipboardList /> },
    { name: "Sales Reports", path: "/sales-reports", icon: <FaChartBar /> },
    { name: "Calendar", path: "/calendar", icon: <FaCalendarAlt /> },
  ];

  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const isLeadManagementActive = submenuItems.some((item) =>
    location.pathname.startsWith(item.path),
  );

  const handleNavigation = (path: string) => {
    if (location.pathname !== path) {
      navigate(path);
    }
  };

  return (
    <div className={`dashboard-wrapper ${collapsed ? "collapsed" : ""}`}>
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          {!collapsed && <h3>Admin</h3>}
          <FaBars onClick={() => setCollapsed((prev) => !prev)} />
        </div>

        {/* Dashboard */}
        <div
          className={`menu-item ${isActive("/") ? "active" : ""}`}
          onClick={() => handleNavigation("/")}
        >
          <FaTachometerAlt />
          {!collapsed && <span>Dashboard Overview</span>}
        </div>

        {/* Lead Management */}
        <div
          className={`menu-item ${isLeadManagementActive ? "active" : ""}`}
          onClick={() => setLeadOpen((prev) => !prev)}
        >
          <FaClipboardList />
          {!collapsed && (
            <>
              <span>Lead Management</span>
              <FaChevronDown
                className={`dropdown-icon ${leadOpen ? "rotate" : ""}`}
              />
            </>
          )}
        </div>

        {/* Submenu */}
        {leadOpen && !collapsed && (
          <div className="submenu">
            {submenuItems.map((sub) => (
              <div
                key={sub.path} // ✅ FIX: better key
                className={`submenu-item ${isActive(sub.path) ? "active" : ""}`}
                onClick={() => handleNavigation(sub.path)}
              >
                {sub.icon}
                <span>{sub.name}</span>
              </div>
            ))}
          </div>
        )}

        {/* Other Menu */}
        {menuItems
          .filter((item) => item.path !== "/") // ✅ cleaner than name check
          .map((item) => (
            <div
              key={item.path} // ✅ FIX
              className={`menu-item ${isActive(item.path) ? "active" : ""}`}
              onClick={() => handleNavigation(item.path)}
            >
              {item.icon}
              {!collapsed && <span>{item.name}</span>}
            </div>
          ))}
      </div>

      {/* Main Area */}
      <div className="main-area">
        {/* Topbar */}
        <div className="topbar">
          <img src="/logo2.png" alt="Logo" className="logo-img" />

          <div className="top-right">
            <div className="notification">
              <FaBell />
              <span className="badge">3</span>
            </div>

            <div className="profile-card">
              <div className="profile-info">
                <span className="profile-name">Admin</span>
                <span className="profile-role">Administrator</span>
              </div>

              <div className="profile-avatar">
                <img src="https://i.pravatar.cc/40" alt="profile" />
              </div>

              <FaChevronDown className="profile-dropdown" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
