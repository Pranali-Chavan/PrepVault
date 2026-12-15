
import { CalendarDays } from "lucide-react";
import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const breadcrumb =
    location.pathname === "/tasks"
      ? "My Tasks / Overview"
      : "Dashboard / Overview";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div>
        <p className="breadcrumb">{breadcrumb}</p>
        <h1>My Study Planner</h1>
      </div>

      <div className="today-label">
        <CalendarDays size={18} />
        <span>{today}</span>
      </div>
    </header>
  );
}

export default Header;
