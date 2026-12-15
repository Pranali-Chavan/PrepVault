
import { useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  CalendarDays,
  LogOut,
  Timer,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const activeView =
    location.pathname === "/tasks"
      ? "tasks"
      : location.pathname === "/timer"
        ? "timer"
        : "dashboard";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <BookOpen size={21} />
        </div>
        <span>PrepVault</span>
      </div>

      <div className="nav-label">MENU</div>

      <button
        type="button"
        className={`nav-item ${activeView === "dashboard" ? "active" : ""}`}
        onClick={() => navigate("/dashboard")}
      >
        <LayoutDashboard size={18} />
        <span>Dashboard</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeView === "tasks" ? "active" : ""}`}
        onClick={() => navigate("/tasks")}
      >
        <CalendarDays size={18} />
        <span>My Tasks</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeView === "timer" ? "active" : ""}`}
        onClick={() => navigate("/timer")}
      >
        <Timer size={18} />
        <span>Study Timer</span>
      </button>

      <div className="sidebar-bottom">
        <div className="profile">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div>
            <strong>{user?.name || "User"}</strong>
            <small>{user?.email || "PrepVault User"}</small>
          </div>
        </div>

        <button
          type="button"
          className="nav-item"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
