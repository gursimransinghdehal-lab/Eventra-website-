import React, { useState, useRef, useEffect } from "react";
import { Menu, LogOut, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export const Navbar = ({ setSidebarOpen }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="sticky top-0 z-40 h-16 border-b border-zinc-800 px-4 flex justify-between items-center bg-[#020617]">
      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden text-white"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={22} />
        </button>

        <Link to={"/"}>
          <h1 className="text-white font-bold text-lg md:hidden">Eventra</h1>
        </Link>
      </div>

      {/* PROFILE */}
      <div className="relative" ref={dropdownRef}>
        <div
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 cursor-pointer px-3 py-1 rounded-md"
        >
          <h2 className="text-sm text-zinc-300">Admin</h2>

          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
            A
          </div>
        </div>

        {open && (
          <div className="absolute right-0 mt-2 w-44 bg-zinc-900 border border-zinc-700 rounded-md shadow-xl z-50 overflow-hidden">
            {/* MY PURCHASES (ADDED) */}
            <Link
              to="/purchases"
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer transition"
            >
              <ShoppingBag size={16} />
              <span>My Purchases</span>
            </Link>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-300 hover:text-red-400 hover:bg-zinc-800 cursor-pointer transition"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};