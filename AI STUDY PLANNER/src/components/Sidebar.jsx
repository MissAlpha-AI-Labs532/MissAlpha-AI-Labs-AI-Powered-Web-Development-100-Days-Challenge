
import { NavLink } from "react-router-dom";

import {
  FiGrid,
  FiBookOpen,
  FiCalendar,
  FiClipboard,
  FiBarChart2,
  FiClock,
  FiSettings,
  FiHome,
  FiX,
  FiBell,FiUser
} from "react-icons/fi";

import "../styles/Sidebar.css";

function Sidebar({ isOpen, closeSidebar }) {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiGrid />
    },
    {
      name: "My Subjects",
      path: "/subjects",
      icon: <FiBookOpen />
    },
    {
      name: "Study Planner",
      path: "/study-planner",
      icon: <FiClock />
    },
    {
      name: "Tasks & Deadlines",
      path: "/tasks",
      icon: <FiClipboard />
    },
    {
      name: "Recommendations",
      path: "/recommendations",
      icon: <FiBarChart2 />
    },
    {
      name: "Progress",
      path: "/progress",
      icon: <FiBarChart2 />
    },
    {
      name: "Focus Timer",
      path: "/focus-timer",
      icon: <FiClock />
    },
    {
      name: "Calendar",
      path: "/calendar",
      icon: <FiCalendar />
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: <FiBell />
    },
    {
     name: "Profile",
     path: "/profile",
     icon: <FiUser />
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FiSettings />
    }
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-header">

          <div>
            <span className="sidebar-label">MENU</span>
          </div>

          <button
            className="sidebar-close"
            onClick={closeSidebar}
          >
            <FiX />
          </button>

        </div>

        <nav className="sidebar-nav">

          {menuItems.map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
              onClick={closeSidebar}
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              <span>{item.name}</span>

            </NavLink>

          ))}

        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-tip">

            <div className="tip-icon">✦</div>

            <h4>Stay Focused!</h4>

            <p>
              Small steps every day lead to big achievements.
            </p>

          </div>

          <div className="sidebar-footer">
            <FiHome />
            <span>StudyFlow © 2026</span>
          </div>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;
