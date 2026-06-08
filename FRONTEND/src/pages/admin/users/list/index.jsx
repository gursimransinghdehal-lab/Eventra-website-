// import React, { useEffect, useState } from "react";
// import { Eye, Pencil, Trash2, Search, Loader2 } from "lucide-react";
// import { Link } from "react-router-dom";
// import AdminLayout from "../../../../admin-layout";
// import { UsersStore } from "../../../../store/userStore";
// import Loading from "../../../../components/Loader";

// export default function UsersList() {
//   const {
//     Userslist,
//     fetchUsers,
//     loading,
//     editUserStatus,
//     deleteUser,
//     totalPages,
//   } = UsersStore();

//   // LOCAL PAGE STATE
//   const [currentPage, setCurrentPage] = useState(1);

//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");

//   const [statusFilter, setStatusFilter] = useState("active");

//   const [statusLoadingId, setStatusLoadingId] = useState(null);

//   const [localUsers, setLocalUsers] = useState([]);
//   const [tableLoading, setTableLoading] = useState(true);

//   const [searchLoading, setSearchLoading] = useState(false);

//   // DEBOUNCE SEARCH
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(searchTerm);
//       setCurrentPage(1);
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [searchTerm]);

//   // FETCH USERS
//   useEffect(() => {
//     setTableLoading(true);

//     setSearchLoading(!!debouncedSearch);

//     fetchUsers(currentPage, statusFilter, debouncedSearch);

//     setTimeout(() => {
//       setTableLoading(false);

//       setSearchLoading(false);
//     }, 300);
//   }, [currentPage, statusFilter, debouncedSearch]);

//   // SET LOCAL USERS
//   useEffect(() => {
//     setLocalUsers(Userslist);
//   }, [Userslist]);

// useEffect(() => {
//   const el = document.getElementById("admin-main-scroll");

//   if (el) {
//     el.scrollTo({ top: 0, behavior: "smooth" });
//   }
// }, [currentPage]);

//   // TOGGLE STATUS WITHOUT FULL RELOAD
//   const handleToggleStatus = (user) => {
//     const updatedStatus = user.status === "active" ? "inactive" : "active";

//     setStatusLoadingId(user._id);

//     setLocalUsers((prevUsers) =>
//       prevUsers.map((u) =>
//         u._id === user._id ? { ...u, status: updatedStatus } : u,
//       ),
//     );

//     editUserStatus(user._id, updatedStatus, (type) => {
//       if (type === "success") {
//         fetchUsers(currentPage, statusFilter, debouncedSearch);
//       } else {
//         setLocalUsers((prevUsers) =>
//           prevUsers.map((u) =>
//             u._id === user._id ? { ...u, status: user.status } : u,
//           ),
//         );
//       }

//       setStatusLoadingId(null);
//     });
//   };

//   const handleDeleteClick = (user) => {
//     setSelectedUser(user);
//     setShowDeleteModal(true);
//   };

//   useEffect(() => {
//     if (!loading && currentPage > 1 && localUsers.length === 0) {
//       setCurrentPage((prev) => prev - 1);
//     }
//   }, [localUsers, currentPage, loading]);

//   return (
//     <AdminLayout
//       title={"Users"}
//       desc={"List of all users"}
//       headerRight={
//         <Link
//           to="/dashboard/users/create"
//           className="
//       inline-flex items-center gap-2
//       px-5 py-2.5
//       rounded-xl
//       bg-gradient-to-r from-blue-600 to-indigo-600
//       hover:from-blue-500 hover:to-indigo-500
//       text-white text-sm font-semibold
//       shadow-lg shadow-blue-900/30
//       hover:shadow-blue-500/20
//       border border-blue-400/20
//       transition-all duration-200
//       hover:scale-[1.02]
//       active:scale-[0.98]
//     "
//         >
//           + Create User
//         </Link>
//       }
//     >
//       <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6 md:py-8">
//         {/* SEARCH + FILTER */}
//         <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-6">
//           <div className="relative w-full lg:max-w-md">
//             <Search
//               size={18}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
//             />

//             <input
//               type="text"
//               placeholder="Search by first name, last name or email..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-all duration-200 shadow-lg"
//             />

//             {searchLoading && (
//               <Loader2
//                 size={16}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 animate-spin"
//               />
//             )}
//           </div>

//           <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 p-1 rounded-xl w-fit shadow-lg">
//             <button
//               onClick={() => {
//                 setCurrentPage(1);
//                 setStatusFilter("active");
//               }}
//               className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200 ${
//                 statusFilter === "active"
//                   ? "bg-green-500 text-white shadow-md"
//                   : "text-zinc-400 hover:bg-zinc-800"
//               }`}
//             >
//               Active
//             </button>

//             <button
//               onClick={() => {
//                 setCurrentPage(1);
//                 setStatusFilter("inactive");
//               }}
//               className={`px-4 py-2 rounded-lg text-sm cursor-pointer font-medium transition-all duration-200 ${
//                 statusFilter === "inactive"
//                   ? "bg-red-500 text-white shadow-md"
//                   : "text-zinc-400 hover:bg-zinc-800"
//               }`}
//             >
//               Inactive
//             </button>

//             <button
//               onClick={() => {
//                 setCurrentPage(1);
//                 setStatusFilter("all");
//               }}
//               className={`px-4 py-2 rounded-lg text-sm cursor-pointer font-medium transition-all duration-200 ${
//                 statusFilter === "all"
//                   ? "bg-blue-500 text-white shadow-md"
//                   : "text-zinc-400 hover:bg-zinc-800"
//               }`}
//             >
//               All
//             </button>
//           </div>
//         </div>

//         <div className="mt-6 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="min-w-full table-auto border-collapse">
//               <thead className="bg-zinc-800/80 sticky top-0 z-10">
//                 <tr className="text-zinc-300 text-sm border-b border-zinc-700">
//                   <th className="px-4 py-4 text-left">S.No</th>
//                   <th className="px-4 py-4 text-left">First Name</th>
//                   <th className="px-4 py-4 text-left">Last Name</th>
//                   <th className="px-4 py-4 text-left">Email</th>
//                   <th className="px-4 py-4 text-left">Phone</th>
//                   <th className="px-4 py-4 text-left">Status</th>
//                   <th className="px-4 py-4 text-left">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {tableLoading && loading ? (
//                   <tr>
//                     <td colSpan="7">
//                       <Loading />
//                     </td>
//                   </tr>
//                 ) : localUsers.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="text-center py-10 text-zinc-400">
//                       No users found
//                     </td>
//                   </tr>
//                 ) : (
//                   localUsers.map((user, index) => (
//                     <tr
//                       key={user._id}
//                       className="border-b border-zinc-800 hover:bg-zinc-800/40 transition-all duration-200"
//                     >
//                       <td className="px-4 py-4 text-zinc-400 whitespace-nowrap">
//                         {(currentPage - 1) * 10 + index + 1}
//                       </td>

//                       <td className="px-4 py-4 text-white font-medium">
//                         <div className="max-w-[180px] break-words">
//                           {user.firstName}
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-zinc-400">
//                         <div className="max-w-[180px] break-words">
//                           {user.lastName}
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-zinc-400">
//                         <div className="max-w-[260px] break-all">
//                           {user.email}
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-zinc-400 whitespace-nowrap">
//                         {user.phoneNumber}
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex items-center gap-3">
//                           <span
//                             className={`text-sm font-medium ${
//                               user.status === "active"
//                                 ? "text-green-400"
//                                 : "text-red-400"
//                             }`}
//                           >
//                             {user.status === "active" ? "Active" : "Inactive"}
//                           </span>

//                           <div
//                             onClick={() => {
//                               if (
//                                 user?.role !== "admin" &&
//                                 statusLoadingId !== user._id
//                               ) {
//                                 handleToggleStatus(user);
//                               }
//                             }}
//                             className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
//                               user?.role === "admin" ||
//                               statusLoadingId === user._id
//                                 ? "cursor-not-allowed opacity-50"
//                                 : "cursor-pointer"
//                             } ${
//                               user.status === "active"
//                                 ? "bg-green-500"
//                                 : "bg-zinc-600"
//                             }`}
//                           >
//                             {statusLoadingId === user._id ? (
//                               <Loader2
//                                 size={14}
//                                 className="text-white animate-spin mx-auto"
//                               />
//                             ) : (
//                               <div
//                                 className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
//                                   user.status === "active"
//                                     ? "translate-x-6"
//                                     : ""
//                                 }`}
//                               />
//                             )}
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex items-center gap-2">
//                           <Link
//                             to={`/dashboard/users/details/${user?._id}`}
//                             className="p-2 rounded-lg bg-zinc-800 hover:bg-blue-500/20 text-zinc-400 hover:text-blue-400 transition"
//                           >
//                             <Eye size={16} />
//                           </Link>

//                           <Link
//                             to={`/dashboard/users/edit/${user?._id}`}
//                             className="p-2 rounded-lg bg-zinc-800 hover:bg-yellow-500/20 text-zinc-400 hover:text-yellow-400 transition"
//                           >
//                             <Pencil size={16} />
//                           </Link>

//                           {user?.role !== "admin" && (
//                             <button
//                               onClick={() => handleDeleteClick(user)}
//                               className="p-2 rounded-lg bg-zinc-800 hover:bg-red-500/20 cursor-pointer text-zinc-400 hover:text-red-400 transition"
//                             >
//                               <Trash2 size={16} />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* PAGINATION */}
//           <div className="flex justify-center gap-2 mt-4 mb-4">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((prev) => prev - 1)}
//               className="px-3 py-1 bg-zinc-800 text-white cursor-pointer rounded disabled:opacity-40"
//             >
//               Prev
//             </button>

//             <span className="px-3 py-1 text-white">
//               {currentPage} / {totalPages}
//             </span>

//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage((prev) => prev + 1)}
//               className="px-3 py-1 bg-zinc-800 text-white cursor-pointer rounded disabled:opacity-40"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* DELETE MODAL */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
//           <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 w-[90%] max-w-md">
//             <h2 className="text-white text-lg font-semibold">Are you sure?</h2>

//             <p className="text-zinc-400 mt-2">
//               Do you really want to delete{" "}
//               <span className="text-white font-medium">
//                 {selectedUser?.firstName}
//               </span>
//               ?
//             </p>

//             <div className="flex justify-end gap-3 mt-6">
//               <button
//                 onClick={() => setShowDeleteModal(false)}
//                 className="px-4 py-2 rounded-lg bg-zinc-700 text-white hover:bg-zinc-600"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={() => {
//                   deleteUser(selectedUser._id, (type) => {
//                     if (type === "success") {
//                       fetchUsers(currentPage, statusFilter, debouncedSearch);
//                     }
//                   });

//                   setShowDeleteModal(false);
//                   setSelectedUser(null);
//                 }}
//                 className="px-4 py-2 rounded-lg bg-red-600 cursor-pointer text-white hover:bg-red-500"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }

import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, Search, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import AdminLayout from "../../../../admin-layout";
import { UsersStore } from "../../../../store/userStore";
import Loading from "../../../../components/Loader";

export default function UsersList() {
  const {
    Userslist,
    fetchUsers,
    loading,
    editUserStatus,
    deleteUser,
    totalPages,
  } = UsersStore();

  // LOCAL PAGE STATE
  const [currentPage, setCurrentPage] = useState(1);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("active");

  const [statusLoadingId, setStatusLoadingId] = useState(null);

  const [localUsers, setLocalUsers] = useState([]);

  const [tableLoading, setTableLoading] = useState(true);

  const [searchLoading, setSearchLoading] = useState(false);


  const isFetchingRef = React.useRef(false);

  // DEBOUNCE SEARCH
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // FETCH USERS (FIXED ONLY HERE)
  useEffect(() => {
    if (isFetchingRef.current) return;

    const loadUsers = async () => {
      try {
        isFetchingRef.current = true;

        setTableLoading(true);
        setSearchLoading(!!debouncedSearch);

        await fetchUsers(currentPage, statusFilter, debouncedSearch);
      } catch (err) {
        console.log(err);
      } finally {
        setTableLoading(false);
        setSearchLoading(false);
        isFetchingRef.current = false;
      }
    };

    loadUsers();
  }, [currentPage, statusFilter, debouncedSearch]);

  // SET LOCAL USERS (UNCHANGED)
  useEffect(() => {
    setLocalUsers(Userslist);
  }, [Userslist]);

  // SCROLL TOP (UNCHANGED)
  useEffect(() => {
    const el = document.getElementById("admin-main-scroll");

    if (el) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  // TOGGLE STATUS WITHOUT FULL RELOAD (UNCHANGED)
  const handleToggleStatus = (user) => {
    const updatedStatus = user.status === "active" ? "inactive" : "active";

    setStatusLoadingId(user._id);

    setLocalUsers((prevUsers) =>
      prevUsers.map((u) =>
        u._id === user._id ? { ...u, status: updatedStatus } : u,
      ),
    );

    editUserStatus(user._id, updatedStatus, (type) => {
      if (type === "success") {
        fetchUsers(currentPage, statusFilter, debouncedSearch);
      } else {
        setLocalUsers((prevUsers) =>
          prevUsers.map((u) =>
            u._id === user._id ? { ...u, status: user.status } : u,
          ),
        );
      }

      setStatusLoadingId(null);
    });
  };

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  // AUTO PAGE FIX (UNCHANGED)
  useEffect(() => {
    if (!loading && currentPage > 1 && localUsers.length === 0) {
      setCurrentPage((prev) => prev - 1);
    }
  }, [localUsers, currentPage, loading]);

  return (
    <AdminLayout
      title={"Users"}
      desc={""}
      headerRight={
        <Link
          to="/dashboard/users/create"
          className="
      inline-flex items-center gap-2
      px-5 py-2.5
      rounded-xl
      bg-gradient-to-r from-blue-600 to-indigo-600
      hover:from-blue-500 hover:to-indigo-500
      text-white text-sm font-semibold
      shadow-lg shadow-blue-900/30
      hover:shadow-blue-500/20
      border border-blue-400/20
      transition-all duration-200
      hover:scale-[1.02]
      active:scale-[0.98]
    "
        >
          + Create User
        </Link>
      }
    >
      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6 md:py-8">
        {/* SEARCH + FILTER */}
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-6">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              type="text"
              placeholder="Search by first name, last name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-all duration-200 shadow-lg"
            />

            {searchLoading && (
              <Loader2
                size={16}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 animate-spin"
              />
            )}
          </div>

          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 p-1 rounded-xl w-fit shadow-lg">
            <button
              onClick={() => {
                setCurrentPage(1);
                setStatusFilter("active");
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200 ${
                statusFilter === "active"
                  ? "bg-green-500 text-white shadow-md"
                  : "text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              Active
            </button>

            <button
              onClick={() => {
                setCurrentPage(1);
                setStatusFilter("inactive");
              }}
              className={`px-4 py-2 rounded-lg text-sm cursor-pointer font-medium transition-all duration-200 ${
                statusFilter === "inactive"
                  ? "bg-red-500 text-white shadow-md"
                  : "text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              Inactive
            </button>

            <button
              onClick={() => {
                setCurrentPage(1);
                setStatusFilter("all");
              }}
              className={`px-4 py-2 rounded-lg text-sm cursor-pointer font-medium transition-all duration-200 ${
                statusFilter === "all"
                  ? "bg-blue-500 text-white shadow-md"
                  : "text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              All
            </button>
          </div>
        </div>

        <div className="mt-6 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-zinc-800/80 sticky top-0 z-10">
                <tr className="text-zinc-300 text-sm border-b border-zinc-700">
                  <th className="px-4 py-4 text-left">S.No</th>
                  <th className="px-4 py-4 text-left">First Name</th>
                  <th className="px-4 py-4 text-left">Last Name</th>
                  <th className="px-4 py-4 text-left">Email</th>
                  <th className="px-4 py-4 text-left">Phone</th>
                  <th className="px-4 py-4 text-left">Status</th>
                  <th className="px-4 py-4 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>
                {tableLoading && loading ? (
                  <tr>
                    <td colSpan="7">
                      <Loading />
                    </td>
                  </tr>
                ) : localUsers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-zinc-400">
                      No users found
                    </td>
                  </tr>
                ) : (
                  localUsers.map((user, index) => (
                    <tr
                      key={user._id}
                      className="border-b border-zinc-800 hover:bg-zinc-800/40 transition-all duration-200"
                    >
                      <td className="px-4 py-4 text-zinc-400 whitespace-nowrap">
                        {(currentPage - 1) * 10 + index + 1}
                      </td>

                      <td className="px-4 py-4 text-white font-medium">
                        <div className="max-w-[180px] break-words">
                          {user.firstName}
                        </div>
                      </td>

                      <td className="px-4 py-4 text-zinc-400">
                        <div className="max-w-[180px] break-words">
                          {user.lastName}
                        </div>
                      </td>

                      <td className="px-4 py-4 text-zinc-400">
                        <div className="max-w-[260px] break-all">
                          {user.email}
                        </div>
                      </td>

                      <td className="px-4 py-4 text-zinc-400 whitespace-nowrap">
                        {user.phoneNumber}
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-sm font-medium ${
                              user.status === "active"
                                ? "text-green-400"
                                : "text-red-400"
                            }`}
                          >
                            {user.status === "active" ? "Active" : "Inactive"}
                          </span>

                          <div
                            onClick={() => {
                              if (
                                user?.role !== "admin" &&
                                statusLoadingId !== user._id
                              ) {
                                handleToggleStatus(user);
                              }
                            }}
                            className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
                              user?.role === "admin" ||
                              statusLoadingId === user._id
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer"
                            } ${
                              user.status === "active"
                                ? "bg-green-500"
                                : "bg-zinc-600"
                            }`}
                          >
                            {statusLoadingId === user._id ? (
                              <Loader2
                                size={14}
                                className="text-white animate-spin mx-auto"
                              />
                            ) : (
                              <div
                                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                                  user.status === "active"
                                    ? "translate-x-6"
                                    : ""
                                }`}
                              />
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/dashboard/users/details/${user?._id}`}
                            className="p-2 rounded-lg bg-zinc-800 hover:bg-blue-500/20 text-zinc-400 hover:text-blue-400 transition"
                          >
                            <Eye size={16} />
                          </Link>

                          <Link
                            to={`/dashboard/users/edit/${user?._id}`}
                            className="p-2 rounded-lg bg-zinc-800 hover:bg-yellow-500/20 text-zinc-400 hover:text-yellow-400 transition"
                          >
                            <Pencil size={16} />
                          </Link>
                          {user?.role !== "admin" && (
                            <button
                              onClick={() => handleDeleteClick(user)}
                              className="p-2 rounded-lg bg-zinc-800 hover:bg-red-500/20 cursor-pointer text-zinc-400 hover:text-red-400 transition"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex justify-center gap-2 mt-4 mb-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-3 py-1 bg-zinc-800 text-white cursor-pointer rounded disabled:opacity-40"
            >
              Prev
            </button>

            <span className="px-3 py-1 text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-3 py-1 bg-zinc-800 text-white cursor-pointer rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 w-[90%] max-w-md">
            <h2 className="text-white text-lg font-semibold">Are you sure?</h2>

            <p className="text-zinc-400 mt-2">
              Do you really want to delete{" "}
              <span className="text-white font-medium">
                {selectedUser?.firstName}
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg bg-zinc-700 text-white hover:bg-zinc-600"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  deleteUser(selectedUser._id, (type) => {
                    if (type === "success") {
                      fetchUsers(currentPage, statusFilter, debouncedSearch);
                    }
                  });

                  setShowDeleteModal(false);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 rounded-lg bg-red-600 cursor-pointer text-white hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}     