// import React, { useEffect, useRef } from "react";
// import AdminLayout from "../../../admin-layout/index";
// import { usePurchaseStore } from "../../../store/purchaseStore";

// const PurchasedEvents = () => {
//   const { purchases, getAdminPurchases, loading, currentPage, totalPages } =
//     usePurchaseStore();

//   const isFetchingRef = useRef(false);

//   useEffect(() => {
//     if (!getAdminPurchases) return;

//     if (isFetchingRef.current) return;

//     const fetchData = async () => {
//       try {
//         isFetchingRef.current = true;

//         await getAdminPurchases(currentPage, 10);
//       } catch (err) {
    
//       } finally {
//         isFetchingRef.current = false;
//       }
//     };

//     fetchData();
//   }, [currentPage]);

//   useEffect(() => {
//     return () => {
//       usePurchaseStore.setState({ currentPage: 1 });
//     };
//   }, []);

//   useEffect(() => {
//     const el = document.getElementById("admin-main-scroll");

//     if (el) {
//       el.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   }, [currentPage]);

//   const safePurchases = Array.isArray(purchases) ? purchases : [];

//   return (
//     <AdminLayout
//       title={"Purchased Events By User"}
//       desc={"Purchased event details"}
//     >
//       <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6 md:py-8">
//         <div className="mt-6 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="min-w-full table-auto border-collapse">
//               {/* HEADER */}
//               <thead className="bg-zinc-800/80 sticky top-0 z-10">
//                 <tr className="text-zinc-300 text-sm border-b border-zinc-700">
//                   <th className="px-4 py-4 text-left">S.No</th>
//                   <th className="px-4 py-4 text-left">User Name</th>
//                   <th className="px-4 py-4 text-left">Event ID</th>
//                   <th className="px-4 py-4 text-left">Title</th>
//                   <th className="px-4 py-4 text-left">Price</th>
//                   <th className="px-4 py-4 text-left">Event Date</th>
//                   <th className="px-4 py-4 text-left">Event Time</th>
//                 </tr>
//               </thead>

//               {/* BODY */}
//               <tbody>
//                 {loading ? (
//                   <tr>
//                     <td colSpan="7" className="text-center py-10 text-zinc-400">
//                       Loading purchases...
//                     </td>
//                   </tr>
//                 ) : safePurchases.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="text-center py-10 text-zinc-400">
//                       No purchased events found
//                     </td>
//                   </tr>
//                 ) : (
//                   safePurchases.map((item, index) => (
//                     <tr
//                       key={item._id || index}
//                       className="border-b border-zinc-800 hover:bg-zinc-800/40"
//                     >
//                       <td className="px-4 py-4 text-zinc-400">
//                         {(currentPage - 1) * 10 + index + 1}
//                       </td>

//                       <td className="px-4 py-4 text-zinc-300">
//                         <div>
//                           <span className="font-medium text-white">
//                             {item.userId?.firstName || "Unknown"}{" "}
//                             {item.userId?.lastName || ""}
//                           </span>

//                           <div className="text-xs text-zinc-500">
//                             {item.userId?._id || "No ID"}
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-zinc-400 text-sm">
//                         {item.eventId?._id || item.eventId}
//                       </td>

//                       <td className="px-4 py-4 text-white font-medium">
//                         {item.title || item.eventId?.title || "-"}
//                       </td>

//                       <td className="px-4 py-4">
//                         <span
//                           className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                             item.eventPrice === 0
//                               ? "bg-green-500/10 text-green-400"
//                               : "bg-yellow-500/10 text-yellow-400"
//                           }`}
//                         >
//                           {item.eventPrice === 0
//                             ? "Free"
//                             : `₹${item.eventPrice}`}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4 text-zinc-400">
//                         {item.eventDate
//                           ? new Date(item.eventDate).toLocaleDateString("en-IN")
//                           : "-"}
//                       </td>

//                       <td className="px-4 py-4 text-zinc-400">
//                         {item.eventTime || "-"}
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
//               onClick={() => getAdminPurchases(currentPage - 1, 10)}
//               className="px-3 py-1 bg-zinc-800 rounded cursor-pointer disabled:opacity-40"
//             >
//               Prev
//             </button>

//             <span className="px-3 py-1 text-white">
//               {currentPage} / {totalPages}
//             </span>

//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => getAdminPurchases(currentPage + 1, 10)}
//               className="px-3 py-1 bg-zinc-800 cursor-pointer rounded disabled:opacity-40"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// };

// export default PurchasedEvents;




import React, { useEffect, useRef } from "react";
import AdminLayout from "../../../admin-layout/index";
import { usePurchaseStore } from "../../../store/purchaseStore";

const PurchasedEvents = () => {
  const { purchases, getAdminPurchases, loading, currentPage, totalPages } =
    usePurchaseStore();

  const isFetchingRef = useRef(false);

  useEffect(() => {
    if (!getAdminPurchases) return;

    if (isFetchingRef.current) return;

    const fetchData = async () => {
      try {
        isFetchingRef.current = true;

        await getAdminPurchases(currentPage, 10);
      } catch (err) {
      } finally {
        isFetchingRef.current = false;
      }
    };

    fetchData();
  }, [currentPage]);

  useEffect(() => {
    return () => {
      usePurchaseStore.setState({ currentPage: 1 });
    };
  }, []);

  useEffect(() => {
    const el = document.getElementById("admin-main-scroll");

    if (el) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  const safePurchases = Array.isArray(purchases) ? purchases : [];

  return (
    <AdminLayout
      title={"Purchased Events By User"}
      desc={""}
    >
      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6 md:py-8">
        <div className="mt-6 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse">
              {/* HEADER */}
              <thead className="bg-zinc-800/80 sticky top-0 z-10">
                <tr className="text-zinc-300 text-sm border-b border-zinc-700">
                  <th className="px-4 py-4 text-left">S.No</th>
                  <th className="px-4 py-4 text-left">User Name</th>
                  <th className="px-4 py-4 text-left">Event ID</th>
                  <th className="px-4 py-4 text-left">Title</th>
                  <th className="px-4 py-4 text-left">Price</th>
                  <th className="px-4 py-4 text-left">Event Date</th>
                  <th className="px-4 py-4 text-left">Event Time</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-zinc-400">
                      Loading purchases...
                    </td>
                  </tr>
                ) : safePurchases.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-zinc-400">
                      No purchased events found
                    </td>
                  </tr>
                ) : (
                  safePurchases.map((item, index) => (
                    <tr
                      key={item._id || index}
                      className="border-b border-zinc-800 hover:bg-zinc-800/40"
                    >
                      <td className="px-4 py-4 text-zinc-400">
                        {(currentPage - 1) * 10 + index + 1}
                      </td>

                      <td className="px-4 py-4 text-zinc-300">
                        <div>
                          <span className="font-medium text-white">
                            {item.userId?.firstName || "Unknown"}{" "}
                            {item.userId?.lastName || ""}
                          </span>

                          <div className="text-xs text-zinc-500">
                            {item.userId?._id || "No ID"}
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-zinc-400 text-sm">
                        {item.eventId?._id || item.eventId}
                      </td>

                      <td className="px-4 py-4 text-white font-medium">
                        {item.title || item.eventId?.title || "-"}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            item.eventPrice === 0
                              ? "bg-green-500/10 text-green-400"
                              : "bg-yellow-500/10 text-yellow-400"
                          }`}
                        >
                          {item.eventPrice === 0
                            ? "Free"
                            : `₹${item.eventPrice}`}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-zinc-400">
                        {item.eventDate
                          ? new Date(item.eventDate).toLocaleDateString("en-IN")
                          : "-"}
                      </td>

                      <td className="px-4 py-4 text-zinc-400">
                        {item.eventTime || "-"}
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
              onClick={() =>
                usePurchaseStore.setState({
                  currentPage: currentPage - 1,
                })
              }
              className="px-3 py-1 bg-zinc-800 rounded cursor-pointer disabled:opacity-40"
            >
              Prev
            </button>

            <span className="px-3 py-1 text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                usePurchaseStore.setState({
                  currentPage: currentPage + 1,
                })
              }
              className="px-3 py-1 bg-zinc-800 cursor-pointer rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default PurchasedEvents;
