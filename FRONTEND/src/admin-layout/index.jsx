// import { useState } from "react";
// import { Navbar } from "../components/AdminNavbar";
// import SectionHeader from "../components/SectionHeader";
// import Sidebar from "../components/Sidebar";

// const AdminLayout = ({ title, desc, children, headerRight }) => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="flex h-screen bg-[#020617] overflow-hidden">
//       {/* SIDEBAR */}
//       <div
//         className={`
//           fixed md:sticky md:top-0 top-0 left-0 z-[60]
//           w-[250px] h-full bg-[#020617] border-r border-zinc-800
//           transform transition-transform duration-300
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
//           md:translate-x-0
//         `}
//       >
//         <Sidebar setSidebarOpen={setSidebarOpen} />
//       </div>

//       {/* OVERLAY */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-50 md:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* MAIN AREA */}
//       <div className="flex flex-col flex-1 w-full h-screen">
//         <div className="sticky top-0 z-50 bg-[#020617] border-b border-zinc-800">
//           <Navbar setSidebarOpen={setSidebarOpen} />
//         </div>

//         <main
//           id="admin-main-scroll"
//           className="flex-1 overflow-y-auto bg-[#0f172a] text-white"
//         >
//           {/* HEADER */}
//           <div className="flex justify-between items-center px-4 md:px-6 pt-8">
//             <SectionHeader title={title} desc={desc} mainClass={""} />
//             {headerRight && <div>{headerRight}</div>}
//           </div>

//           <div className="main-content">{children}</div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;




import { useState } from "react";
import { Navbar } from "../components/AdminNavbar";
import SectionHeader from "../components/SectionHeader";
import Sidebar from "../components/Sidebar";

const AdminLayout = ({ title, desc, children, headerRight }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#020617] overflow-hidden">
      {/* SIDEBAR */}
      <div
        className={`
          fixed md:sticky md:top-0 top-0 left-0 z-[60]
          w-[250px] h-full bg-[#020617] border-r border-zinc-800
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <Sidebar setSidebarOpen={setSidebarOpen} />
      </div>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1 w-full h-screen">
        <div className="sticky top-0 z-50 bg-[#020617] border-b border-zinc-800">
          <Navbar setSidebarOpen={setSidebarOpen} />
        </div>

        <main
          id="admin-main-scroll"
          className="flex-1 overflow-y-auto bg-[#0f172a] text-white"
        >
          {/* HEADER */}
          <div className="px-4 md:px-6 pt-8">
  <div className="flex justify-between items-center">
            <SectionHeader title={title} desc={desc} mainClass={""} />
            {headerRight && <div>{headerRight}</div>}
          </div>
          </div>

          <div className="main-content">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;




