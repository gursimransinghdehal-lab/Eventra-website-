// import React, { useEffect, useState } from "react";
// import AdminLayout from "../../../../admin-layout";
// import Loader from "../../../../components/Loading";
// import { useParams } from "react-router-dom";
// import { UsersStore } from "../../../../store/userStore";
// import BackButton from "../../../../components/BackButton";

// export default function UserDetails() {
//   const { id } = useParams();
//   const getUserById = UsersStore((state) => state.getUserById);

//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const fetchUser = async () => {
//       if (!id) return;

//       const data = await getUserById(id);
//       setUser(data);
//     };

//     fetchUser();
//   }, [id, getUserById]);

//   if (!user) {
//     return (
//       <AdminLayout title={"User Details"} desc={"user profile"}>
//         <Loader />
//       </AdminLayout>
//     );
//   }

//   return (
//     <AdminLayout title={""} desc={""}>
//       {/* CUSTOM HEADER */}
//       <div className="dashboard-header px-10 flex items-start justify-between">
//         <div>
//           <h1 className="text-xl md:text-3xl font-semibold">User Details</h1>

//           <p className="text-zinc-400 text-sm mt-1">user profile</p>
//         </div>

//         <BackButton />
//       </div>

//       <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-8">
//         <div className="max-w-5xl mx-auto">
//           {/* HEADER WRAPPER (PRETTIER STRUCTURE) */}
//           <div className="mb-6">
//             {/* TITLE SECTION */}
//             <div className="flex items-center justify-between border border-zinc-800 bg-zinc-900/40 rounded-xl px-5 py-4">
//               <div>
//                 <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                   {user.firstName} {user.lastName}
//                 </h1>

//                 <p className="text-zinc-400 text-sm mt-1">
//                   User Profile Details
//                 </p>
//               </div>

//               <span
//                 className={`px-4 py-1 text-xs rounded-full font-medium ${
//                   user.status === "active"
//                     ? "bg-green-500/20 text-green-400"
//                     : "bg-red-500/20 text-red-400"
//                 }`}
//               >
//                 {user.status.toUpperCase()}
//               </span>
//             </div>
//           </div>

//           {/* DETAILS GRID */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
//               <p className="text-zinc-400 text-sm">First Name</p>
//               <p className="mt-1 text-lg font-medium">{user.firstName}</p>
//             </div>

//             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
//               <p className="text-zinc-400 text-sm">Last Name</p>
//               <p className="mt-1 text-lg font-medium">{user.lastName}</p>
//             </div>

//             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
//               <p className="text-zinc-400 text-sm">Email Address</p>
//               <p className="mt-1 text-lg font-medium break-all">{user.email}</p>
//             </div>

//             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
//               <p className="text-zinc-400 text-sm">Phone Number</p>
//               <p className="mt-1 text-lg font-medium">{user.phoneNumber}</p>
//             </div>

//             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 md:col-span-2 hover:border-zinc-700 transition">
//               <p className="text-zinc-400 text-sm">Password</p>
//               <p className="mt-1 text-lg font-medium tracking-widest">
//                 ********
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
import AdminLayout from "../../../../admin-layout";
import Loader from "../../../../components/Loading";
import { useParams } from "react-router-dom";
import { UsersStore } from "../../../../store/userStore";
import BackButton from "../../../../components/BackButton";

export default function UserDetails() {
  const { id } = useParams();
  const getUserById = UsersStore((state) => state.getUserById);

  const [user, setUser] = useState(null);
  const fetchedRef = useRef(false);
 useEffect(() => {
   if (fetchedRef.current) return;

   const fetchUser = async () => {
     if (!id) return;

     fetchedRef.current = true;

     const data = await getUserById(id);

     setUser(data);
   };

   fetchUser();
 }, [id]);

  if (!user) {
    return (
      <AdminLayout title={"User Details"} desc={"user profile"}>
        <Loader />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={""} desc={""}>
      {/* CUSTOM HEADER */}
      <div className="dashboard-header px-10 flex items-start justify-between">
        <div>
          <h1 className="text-xl md:text-3xl font-semibold">User Details</h1>

          
        </div>

        <BackButton />
      </div>

      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-8">
        <div className="max-w-5xl mx-auto">
          {/* HEADER WRAPPER (PRETTIER STRUCTURE) */}
          <div className="mb-6">
            {/* TITLE SECTION */}
            <div className="flex items-center justify-between border border-zinc-800 bg-zinc-900/40 rounded-xl px-5 py-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  {user.firstName} {user.lastName}
                </h1>

                <p className="text-zinc-400 text-sm mt-1">
                  User Profile Details
                </p>
              </div>

              <span
                className={`px-4 py-1 text-xs rounded-full font-medium ${
                  user.status === "active"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {user.status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* DETAILS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
              <p className="text-zinc-400 text-sm">First Name</p>
              <p className="mt-1 text-lg font-medium">{user.firstName}</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
              <p className="text-zinc-400 text-sm">Last Name</p>
              <p className="mt-1 text-lg font-medium">{user.lastName}</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
              <p className="text-zinc-400 text-sm">Email Address</p>
              <p className="mt-1 text-lg font-medium break-all">{user.email}</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
              <p className="text-zinc-400 text-sm">Phone Number</p>
              <p className="mt-1 text-lg font-medium">{user.phoneNumber}</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 md:col-span-2 hover:border-zinc-700 transition">
              <p className="text-zinc-400 text-sm">Password</p>
              <p className="mt-1 text-lg font-medium tracking-widest">
                ********
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
