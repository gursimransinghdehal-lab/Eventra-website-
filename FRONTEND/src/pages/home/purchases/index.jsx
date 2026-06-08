// import React, { useEffect, useRef } from "react";
// import Layout from "../../../layout/index";
// import Loader from "../../../components/Loading";
// import { usePurchaseStore } from "../../../store/purchaseStore";
// import { useNavigate } from "react-router-dom";

// const Purchases = () => {
//   const navigate = useNavigate();

//   const { purchases, getUserPurchases, loading, error } = usePurchaseStore();
// const fetchedRef = useRef(false);
// useEffect(() => {
//   if (fetchedRef.current) return;

//   const userId = localStorage.getItem("userId");

//   if (!userId) return;

//   fetchedRef.current = true;

//   usePurchaseStore.setState({ purchases: [] });

//   getUserPurchases(userId);
// }, []);

//   return (
//     <Layout>
//       <div className="min-h-screen bg-[#020817] p-6 md:p-10">
//         <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
//           My Purchased Events
//         </h1>

//         {loading && (
//           <div className="flex justify-center py-10">
//             <Loader />
//           </div>
//         )}

//         {error && <div className="text-red-400 mb-4">{error}</div>}

//         {/* GRID */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
//           {purchases?.map((purchase) => (
//             <div
//               key={purchase._id}
//               onClick={() =>
//                 navigate(
//                   `/events/details/${
//                     purchase.eventId?._id || purchase.eventId
//                   }`,
//                   { state: { fromPurchase: true } },
//                 )
//               }
//               className="cursor-pointer bg-[#0b1220] rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-500 transition"
//             >
//               {/* IMAGE (VERTICAL STYLE) */}
//               <div className="h-64 w-full overflow-hidden">
//                 <img
//                   src={`http://localhost:4000/uploads/images/${purchase.eventId?.photo}`}
//                   alt={purchase.eventId?.title}
//                   className="w-full h-full object-cover hover:scale-105 transition duration-300"
//                 />
//               </div>

//               {/* CONTENT */}
//               <div className="p-3 text-white space-y-1">
//                 <h2 className="text-sm font-semibold truncate">
//                   {purchase.title || "No title"}
//                 </h2>

//                 <p className="text-xs text-gray-400">
//                   {purchase.eventDate
//                     ? new Date(purchase.eventDate).toDateString()
//                     : "No date"}
//                 </p>

//                 <div className="flex items-center justify-between pt-1">
//                   <span className="text-green-400 text-sm font-semibold">
//                     ₹{purchase.eventPrice || 0}
//                   </span>

//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       navigate(
//                         `/events/details/${
//                           purchase.eventId?._id || purchase.eventId
//                         }`,
//                         { state: { fromPurchase: true } },
//                       );
//                     }}
//                     className="text-xs px-2 py-1 cursor-pointer bg-white text-black rounded"
//                   >
//                     View
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {!loading && purchases.length === 0 && (
//           <div className="text-center text-gray-400 mt-20">
//             {/* No purchases found */}
//           </div>
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Purchases;




import React, { useEffect, useRef } from "react";
import Layout from "../../../layout/index";
import Loader from "../../../components/Loading";
import { usePurchaseStore } from "../../../store/purchaseStore";
import { useNavigate } from "react-router-dom";

const Purchases = () => {
  const navigate = useNavigate();

  const { purchases, getUserPurchases, loading, error } = usePurchaseStore();
  const fetchedRef = useRef(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (fetchedRef.current) return;

    const userId = localStorage.getItem("userId");

    if (!userId) return;

    fetchedRef.current = true;

    usePurchaseStore.setState({ purchases: [] });

    getUserPurchases(userId);
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-[#020817] p-6 md:p-10">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
          My Purchased Events
        </h1>

        {loading && (
          <div className="flex justify-center py-10">
            <Loader />
          </div>
        )}

        {error && <div className="text-red-400 mb-4">{error}</div>}

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {purchases?.map((purchase) => (
            <div
              key={purchase._id}
              onClick={() =>
                navigate(
                  `/events/details/${
                    purchase.eventId?._id || purchase.eventId
                  }`,
                  { state: { fromPurchase: true } },
                )
              }
              className="cursor-pointer bg-[#0b1220] rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-500 transition"
            >
              {/* IMAGE (VERTICAL STYLE) */}
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={`http://localhost:4000/uploads/images/${purchase.eventId?.photo}`}
                  alt={purchase.eventId?.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-3 text-white space-y-1">
                <h2 className="text-sm font-semibold truncate">
                  {purchase.title || "No title"}
                </h2>

                <p className="text-xs text-gray-400">
                  {purchase.eventDate
                    ? new Date(purchase.eventDate).toDateString()
                    : "No date"}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-green-400 text-sm font-semibold">
                    ₹{purchase.eventPrice || 0}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(
                        `/events/details/${
                          purchase.eventId?._id || purchase.eventId
                        }`,
                        { state: { fromPurchase: true } },
                      );
                    }}
                    className="text-xs px-2 py-1 cursor-pointer bg-white text-black rounded"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!loading && purchases.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            {/* No purchases found */}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Purchases;


