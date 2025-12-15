import React, { useState } from "react";
import { FaProjectDiagram, FaBlog, FaEnvelope } from "react-icons/fa";

function Sidebar({ darkMode, toggleTheme }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${darkMode ? "dark" : ""} ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2>{collapsed ? "AD" : "Admin Panel"}</h2>
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "▶" : "◀"}
        </button>
      </div>

      <nav>
        <ul>
          <li><a href="#projects"><FaProjectDiagram /> {!collapsed && "Projects"}</a></li>
          <li><a href="#blogs"><FaBlog /> {!collapsed && "Blogs"}</a></li>
          <li><a href="#contact"><FaEnvelope /> {!collapsed && "Contact"}</a></li>
        </ul>
      </nav>

      <button className="theme-btn" onClick={toggleTheme}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </aside>
  );
}

export default Sidebar;
