// import React, { useEffect, useState } from "react";
// import { useParams, useLocation } from "react-router-dom";
// import Layout from "../../layout";
// import { useEventStore } from "../../store/eventsStore";
// import { usePurchaseStore } from "../../store/purchaseStore";
// import { toast } from "react-toastify";

// import Loader from "../../components/Loading";

// export default function Events() {
//   const { id } = useParams();
//   const location = useLocation();

//   const fromPurchase = location.state?.fromPurchase;

//   const { getEventDetailsById } = useEventStore();
//   const { purchaseEvent, getUserPurchases } = usePurchaseStore();

//   const [event, setEvent] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [successPopup, setSuccessPopup] = useState(false);


//   const [alreadyPurchased, setAlreadyPurchased] = useState(false);

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const data = await getEventDetailsById(id);

//         if (data?.data) {
//           setEvent(data.data);
//         } else {
//           setEvent(data);
//         }
//       } catch (err) {
//         console.error("Failed to fetch event:", err);
//       }
//     };

//     if (id) fetchEvent();
//   }, [id]);

//   useEffect(() => {
//     if (event?._id) {
//       checkPurchase();
//     }
//   }, [event]);


//  const checkPurchase = async () => {
//    try {
//      const user = JSON.parse(localStorage.getItem("user"));

//      if (!user?._id) return;

//      const res = await getUserPurchases(user._id);

//      const purchases = res?.data || [];

//      const isPurchased = purchases.some(
//        (p) => p?.eventId?._id?.toString() === event?._id?.toString(),
//      );

//      setAlreadyPurchased(isPurchased);
//    } catch (err) {
//      console.log(err);
//    }
//  };

//   if (!event) {
//     return (
//       <Layout>
//         <Loader />
//       </Layout>
//     );
//   }

//   const handlePurchase = async () => {
//     try {
//       const userId = localStorage.getItem("userId");

//       const payload = {
//         eventId: event._id,
//         userId: userId,
//         title: event.title,
//         eventPrice: event.price,
//         eventDate: event.eventDate,
//         eventTime: event.eventTime,
//       };

//       const res = await purchaseEvent(payload);

//       setShowModal(false);
//       setSuccessPopup(true);

//       toast.success(res?.message || "🎉 Event Purchased Successfully!");

  
//       setAlreadyPurchased(true);

//       setTimeout(() => {
//         setSuccessPopup(false);
//       }, 2000);
//     } catch (err) {
//       console.log("PURCHASE ERROR:", err);

//       toast.error(
//         err?.response?.data?.message || err?.message || "Purchase failed",
//       );
//     }
//   };

//   return (
//     <Layout>
//       <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="rounded-2xl overflow-hidden border border-zinc-800">
//             <img
//               src={
//                 event.photo
//                   ? `http://localhost:4000/uploads/images/${event.photo}`
//                   : ""
//               }
//               alt="event"
//               className="w-full h-[220px] md:h-[420px] object-cover"
//             />
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
//             <div className="lg:col-span-2">
//               <h1 className="text-xl md:text-3xl font-semibold">
//                 {event.title}
//               </h1>

//               <p className="text-blue-400 text-sm mt-2">
//                 {new Date(event.eventDate).toDateString()} | {event.eventTime}
//               </p>

//               <div className="mt-6">
//                 <h2 className="text-lg font-semibold mb-2">About</h2>
//                 <p className="text-zinc-400 text-sm">{event.description}</p>
//               </div>
//             </div>

//             <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 h-fit">
//               <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
//                 <p className="text-sm">{event.address}</p>
//               </div>

//               <div className="py-4 border-b border-zinc-800">
//                 <p className="text-sm">Gates open at {event.eventTime}</p>
//               </div>

//               <div className="flex items-center justify-between mt-6">
//                 <p className="text-lg font-semibold">₹{event.price}</p>

               
//                 {!alreadyPurchased && !fromPurchase && (
//                   <button
//                     onClick={() => setShowModal(true)}
//                     className="bg-white text-black px-5 py-2 rounded-xl cursor-pointer font-medium hover:bg-zinc-200"
//                   >
//                     Book Tickets
//                   </button>
//                 )}

            
//                 {alreadyPurchased && (
//                   <p className="text-green-500 text-sm font-semibold ml-3">
//                     Purchased
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {showModal && (
//           <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//             <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[90%] max-w-md">
//               <h2 className="text-lg font-semibold text-white mb-3">
//                 Confirm Purchase
//               </h2>

//               <p className="text-zinc-400 text-sm mb-6">
//                 Are you sure you want to purchase this event?
//               </p>

//               <div className="flex justify-end gap-3">
//                 <button
//                   onClick={() => setShowModal(false)}
//                   className="px-4 py-2 rounded-lg cursor-pointer bg-zinc-800"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   onClick={handlePurchase}
//                   className="px-4 py-2 rounded-lg cursor-pointer bg-white text-black"
//                 >
//                   Purchase
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {successPopup && (
//           <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//             <div className="bg-zinc-900 border border-green-600 rounded-2xl p-6 w-[90%] max-w-sm shadow-2xl">
//               <div className="flex justify-center mb-4">
//                 <div className="bg-green-500/20 p-4 rounded-full">
//                   <svg
//                     className="w-10 h-10 text-green-500"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//               </div>

//               <h2 className="text-center text-xl font-semibold">
//                 Purchase Successful
//               </h2>

//               <p className="text-center text-sm text-zinc-400 mt-2">
//                 Your event has been booked successfully.
//               </p>

//               <div className="mt-6 flex justify-center">
//                 <button
//                   onClick={() => setSuccessPopup(false)}
//                   className="px-5 py-2 bg-green-600 rounded-lg"
//                 >
//                   Done
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </Layout>
//   );
// }



import React, { useEffect, useState, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import Layout from "../../layout";
import { useEventStore } from "../../store/eventsStore";
import { usePurchaseStore } from "../../store/purchaseStore";
import { toast } from "react-toastify";

import Loader from "../../components/Loading";

export default function Events() {
  const { id } = useParams();
  const location = useLocation();

  const fromPurchase = location.state?.fromPurchase;

  const { getEventDetailsById } = useEventStore();
  const { purchaseEvent, getUserPurchases } = usePurchaseStore();

  const [event, setEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [successPopup, setSuccessPopup] = useState(false);

  const [alreadyPurchased, setAlreadyPurchased] = useState(false);

  const eventFetchedRef = useRef(false);
  const purchaseCheckedRef = useRef(false);

useEffect(() => {
  if (!id) return;

  // Prevent duplicate API calls
  if (eventFetchedRef.current) return;

  const fetchEvent = async () => {
    try {
      eventFetchedRef.current = true;

      const data = await getEventDetailsById(id);

      if (data?.data) {
        setEvent(data.data);
      } else {
        setEvent(data);
      }
    } catch (err) {
      console.error("Failed to fetch event:", err);
    }
  };

  fetchEvent();
}, [id]);

useEffect(() => {
  if (!event?._id) return;

  // Prevent duplicate API calls
  if (purchaseCheckedRef.current) return;

  purchaseCheckedRef.current = true;

  checkPurchase();
}, [event]);

  const checkPurchase = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user?._id) return;

      const res = await getUserPurchases(user._id);

      const purchases = res?.data || [];

      const isPurchased = purchases.some(
        (p) => p?.eventId?._id?.toString() === event?._id?.toString(),
      );

      setAlreadyPurchased(isPurchased);
    } catch (err) {
      console.log(err);
    }
  };

  if (!event) {
    return (
      <Layout>
        <Loader />
      </Layout>
    );
  }

  const handlePurchase = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const payload = {
        eventId: event._id,
        userId: userId,
        title: event.title,
        eventPrice: event.price,
        eventDate: event.eventDate,
        eventTime: event.eventTime,
      };

      const res = await purchaseEvent(payload);

      setShowModal(false);
      setSuccessPopup(true);

      toast.success(res?.message || "🎉 Event Purchased Successfully!");

      setAlreadyPurchased(true);

      setTimeout(() => {
        setSuccessPopup(false);
      }, 2000);
    } catch (err) {
      console.log("PURCHASE ERROR:", err);

      toast.error(
        err?.response?.data?.message || err?.message || "Purchase failed",
      );
    }
  };

  return (
    <Layout>
      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-zinc-800">
            <img
              src={
                event.photo
                  ? `http://localhost:4000/uploads/images/${event.photo}`
                  : ""
              }
              alt="event"
              className="w-full h-[220px] md:h-[420px] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
              <h1 className="text-xl md:text-3xl font-semibold">
                {event.title}
              </h1>

              <p className="text-blue-400 text-sm mt-2">
                {new Date(event.eventDate).toDateString()} | {event.eventTime}
              </p>

              <div className="mt-6">
                <h2 className="text-lg font-semibold mb-2">About</h2>
                <p className="text-zinc-400 text-sm">{event.description}</p>
              </div>
            </div>

            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 h-fit">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <p className="text-sm">{event.address}</p>
              </div>

              <div className="py-4 border-b border-zinc-800">
                <p className="text-sm">Gates open at {event.eventTime}</p>
              </div>

              <div className="flex items-center justify-between mt-6">
                <p className="text-lg font-semibold">₹{event.price}</p>

                {!alreadyPurchased && !fromPurchase && (
                  <button
                    onClick={() => setShowModal(true)}
                    className="bg-white text-black px-5 py-2 rounded-xl cursor-pointer font-medium hover:bg-zinc-200"
                  >
                    Book Tickets
                  </button>
                )}

                {alreadyPurchased && (
                  <p className="text-green-500 text-sm font-semibold ml-3">
                    Purchased
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[90%] max-w-md">
              <h2 className="text-lg font-semibold text-white mb-3">
                Confirm Purchase
              </h2>

              <p className="text-zinc-400 text-sm mb-6">
                Are you sure you want to purchase this event?
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg cursor-pointer bg-zinc-800"
                >
                  Cancel
                </button>

                <button
                  onClick={handlePurchase}
                  className="px-4 py-2 rounded-lg cursor-pointer bg-white text-black"
                >
                  Purchase
                </button>
              </div>
            </div>
          </div>
        )}

        {successPopup && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-zinc-900 border border-green-600 rounded-2xl p-6 w-[90%] max-w-sm shadow-2xl">
              <div className="flex justify-center mb-4">
                <div className="bg-green-500/20 p-4 rounded-full">
                  <svg
                    className="w-10 h-10 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              <h2 className="text-center text-xl font-semibold">
                Purchase Successful
              </h2>

              <p className="text-center text-sm text-zinc-400 mt-2">
                Your event has been booked successfully.
              </p>

              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setSuccessPopup(false)}
                  className="px-5 py-2 bg-green-600 rounded-lg"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

