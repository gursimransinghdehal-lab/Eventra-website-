import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

const Sidebar = ({ setSidebarOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [eventsOpen, setEventsOpen] = useState(
    location.pathname.startsWith("/dashboard/events"),
  );

  useEffect(() => {
    if (location.pathname.startsWith("/dashboard/events")) {
      setEventsOpen(true);
    }
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    isActive(path)
      ? "bg-blue-600/20 text-blue-400 px-3 py-2 rounded-lg cursor-pointer"
      : "text-zinc-400 px-3 py-2 hover:bg-zinc-800 rounded-lg cursor-pointer";

  const go = (path) => {
    navigate(path);
    if (setSidebarOpen) setSidebarOpen(false);
  };

  return (
    <aside className="h-full w-full flex flex-col bg-[#020617]">
      {/* PROJECT */}
      <Link to={"/"}>
        <div className="hidden md:flex h-16 px-6 items-center text-xl font-bold text-white border-b border-zinc-800">
          Eventra
        </div>
      </Link>

      <nav className="flex-1 px-4 py-4 space-y-2 text-sm">
        {/* HOME */}
        <div
          onClick={() => go("/dashboard")}
          className={linkClass("/dashboard")}
        >
          Dashboard
        </div>

        {/* EVENTS DROPDOWN */}
        <div>
          <div
            onClick={() => setEventsOpen(!eventsOpen)}
            className="text-zinc-400 px-3 py-2 hover:bg-zinc-800 rounded-lg cursor-pointer flex justify-between items-center"
          >
            Events
            <span>{eventsOpen ? "▲" : "▼"}</span>
          </div>

          {eventsOpen && (
            <div className="ml-4 mt-1 space-y-1">
              <div
                onClick={() => go("/dashboard/events/list")}
                className={linkClass("/dashboard/events/list")}
              >
                All Events
              </div>

              <div
                onClick={() => go("/dashboard/events/purchased")}
                className={linkClass("/dashboard/events/purchased")}
              >
                Purchased Events
              </div>
            </div>
          )}
        </div>

        {/* USERS */}
        <div
          onClick={() => go("/dashboard/users/list")}
          className={linkClass("/dashboard/users/list")}
        >
          Users
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;