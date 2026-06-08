// import React, { useState } from "react";
// import { LogOut, ShoppingBag } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useAuthStore } from "../store/authStore";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);
//   const { user, logout } = useAuthStore();
//   const getInitial = (name) => {
//     if (!name) return "U";
//     return name.trim().charAt(0).toUpperCase();
//   };
//   const formatName = (name) => {
//     if (!name) return "User";
//     return name.charAt(0).toUpperCase() + name.slice(1);
//   };

//   return (
//     <nav className="sticky z-80 top-0 bg-[#020617] text-white px-6 py-3 flex items-center justify-between shadow-md border-b border-gray-800">
//       {/* LOGO */}
//       <div className="text-xl font-bold tracking-wide text-white-400">
//         <Link to={"/"}>PROJECT</Link>
//       </div>

//       {/* NAV LINKS */}
//       <div className="hidden md:flex gap-6 text-sm text-gray-300">
//         <Link to="/" className="hover:text-white">
//           EVENTS
//         </Link>
//       </div>

//       {/* USER SECTION */}
//       <div className="relative">
//         <div
//           onClick={() => setOpen(!open)}
//           className="flex items-center gap-2 cursor-pointer"
//         >
//           {/* USER NAME */}
//           <span className="text-sm text-gray-400">
//             {formatName(user?.firstName)}
//           </span>

//           {/* AVATAR */}
//           <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center font-bold">
//             {getInitial(user?.firstName)}
//           </div>
//         </div>

//         {/* DROPDOWN */}
//         {open && (
//           <div className="absolute right-0 mt-2 w-44 bg-[#0f172a] border border-gray-700 rounded-md shadow-lg overflow-hidden">
//             <Link
//               to="/purchases"
//               className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors duration-200"
//             >
//               <ShoppingBag size={16} />
//               <span>My Purchases</span>
//             </Link>

//             <Link
//               to="/login"
//               onClick={logout}
//               className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-300 hover:text-red-400 hover:bg-zinc-800 transition-colors duration-200"
//             >
//               <LogOut size={16} />
//               <span>Logout</span>
//             </Link>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { LogOut, ShoppingBag, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, logout } = useAuthStore();

  const getInitial = (name) => {
    if (!name) return "U";
    return name.trim().charAt(0).toUpperCase();
  };

  const formatName = (name) => {
    if (!name) return "User";
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const isAdmin = user?.role === "admin";

  return (
    <>
      {/* SIDEBAR */}
      {isAdmin && (
        <>
          {/* OVERLAY */}
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 z-40"
            />
          )}
          <div
            className={`fixed top-0 left-0 h-screen z-50 transition-transform duration-300 ease-in-out ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
            style={{
              width: "312px",
            }}
          >
            <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
          </div>
        </>
      )}

      {/* NAVBAR */}
      <nav className="sticky z-30 top-0 bg-[#020617] text-white px-6 py-3 flex items-center justify-between shadow-md border-b border-gray-800">
        {/* LEFT */}
        <div className="flex items-center gap-4">
          {/* HAMBURGER */}
          {isAdmin && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-300 cursor-pointer hover:text-white transition-colors duration-200"
            >
              <Menu size={24} />
            </button>
          )}

          {/* LOGO */}
          <div className="text-xl font-bold tracking-wide text-white-400">
            <Link to={"/"}>Eventra</Link>
          </div>
        </div>

        {/* USER SECTION */}
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 cursor-pointer"
          >
            {/* USER NAME */}
            <span className="text-sm text-gray-400">
              {formatName(user?.firstName)}
            </span>

            {/* AVATAR */}
            <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center font-bold">
              {getInitial(user?.firstName)}
            </div>
          </div>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-[#0f172a] border border-gray-700 rounded-md shadow-lg overflow-hidden">
              <Link
                to="/purchases"
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors duration-200"
              >
                <ShoppingBag size={16} />
                <span>My Purchases</span>
              </Link>

              <Link
                to="/login"
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-300 hover:text-red-400 hover:bg-zinc-800 transition-colors duration-200"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;