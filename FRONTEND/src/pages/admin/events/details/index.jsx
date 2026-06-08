// import React, { useEffect, useState, useRef } from "react";
// import { useParams } from "react-router-dom";
// import AdminLayout from "../../../../admin-layout";
// import Loader from "../../../../components/Loading";
// import { useEventStore } from "../../../../store/eventsStore";
// import { usePurchaseStore } from "../../../../store/purchaseStore";
// import { toast } from "react-toastify";
// import BackButton from "../../../../components/BackButton";

// export default function EventDetails() {
//   const { id } = useParams();

//   const { getEventDetailsById } = useEventStore();

//   const { purchaseEvent, getUserPurchases, getAdminPurchases, purchases } =
//     usePurchaseStore();

//   const [event, setEvent] = useState(null);

//   const [showModal, setShowModal] = useState(false);
//   const [successPopup, setSuccessPopup] = useState(false);
//   const [alreadyPurchased, setAlreadyPurchased] = useState(false);

//   const [attendees, setAttendees] = useState([]);

//   const isFetchingRef = useRef(false);

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const data = await getEventDetailsById(id);
//         setEvent(data?.data || data);
//       } catch (err) {
//         console.error("Failed to fetch event:", err);
//       }
//     };

//     if (id) fetchEvent();
//   }, [id]);

//   // 🔥 FIX 2: combine duplicate purchase-related effects safely
//   useEffect(() => {
//     if (!event?._id) return;

//     const run = async () => {
//       try {
//         // prevent duplicate execution
//         if (isFetchingRef.current) return;
//         isFetchingRef.current = true;

//         const user = JSON.parse(localStorage.getItem("user"));

//         if (user?._id) {
//           const res = await getUserPurchases(user._id);

//           const userPurchases = res?.data || [];

//           const isPurchased = userPurchases.some(
//             (p) => p?.eventId?._id?.toString() === event?._id?.toString(),
//           );

//           setAlreadyPurchased(isPurchased);
//         }

//         await getAdminPurchases(1, 1000);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         isFetchingRef.current = false;
//       }
//     };

//     run();
//   }, [event?._id]);

//   // 🔥 attendees update (unchanged logic, only safer guard)
//   useEffect(() => {
//     if (event?._id && purchases?.length > 0) {
//       const filtered = purchases.filter(
//         (item) => item?.eventId?._id?.toString() === event?._id?.toString(),
//       );

//       setAttendees(filtered);
//     }
//   }, [event, purchases]);

//   const formatDate = (value) => {
//     const d = new Date(value);
//     if (isNaN(d)) return "";
//     return d.toDateString();
//   };

//   const formatTime = (value) => {
//     if (!value) return "";

//     if (typeof value === "string") return value;

//     const d = new Date(value);
//     if (isNaN(d)) return "";

//     return d.toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };

//   const handlePurchase = async () => {
//     try {
//       const userId = localStorage.getItem("userId");

//       const payload = {
//         eventId: event._id,
//         userId,
//         title: event.title,
//         eventPrice: event.price,
//         eventDate: event.eventDate,
//         eventTime: event.eventTime,
//       };

//       const res = await purchaseEvent(payload);

//       setShowModal(false);
//       setSuccessPopup(true);
//       setAlreadyPurchased(true);

//       // refresh admin list once (safe)
//       await getAdminPurchases(1, 1000);

//       toast.success(res?.message || "🎉 Ticket booked successfully!");

//       setTimeout(() => {
//         setSuccessPopup(false);
//       }, 2000);
//     } catch (err) {
//       toast.error(
//         err?.response?.data?.message || err?.message || "Purchase failed",
//       );
//     }
//   };

//   if (!event) {
//     return (
//       <AdminLayout title={"Event Details"} desc={"event descriptions"}>
//         <Loader />
//       </AdminLayout>
//     );
//   }

//   return (
//     <AdminLayout title={""} desc={""}>
//       <div className="dashboard-header px-10 flex items-start justify-between">
//         <div>
//           <h1 className="text-xl md:text-3xl font-semibold">Event Details</h1>
//           <p className="text-zinc-400 text-sm mt-1">event descriptions</p>
//         </div>

//         <BackButton />
//       </div>

//       <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="rounded-2xl overflow-hidden border border-zinc-800">
//             <img
//               src={
//                 event.photo
//                   ? `http://localhost:4000/uploads/images/${event.photo}`
//                   : ""
//               }
//               className="w-full h-[220px] md:h-[420px] object-cover"
//               alt="event"
//             />
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
//             <div className="lg:col-span-2">
//               <h1 className="text-xl md:text-3xl font-semibold">
//                 {event.title}
//               </h1>

//               <p className="text-blue-400 text-sm mt-2">
//                 {formatDate(event.eventDate)} | {formatTime(event.eventTime)}
//               </p>

//               <div className="mt-6">
//                 <h2 className="text-lg font-semibold mb-2">About</h2>
//                 <p className="text-zinc-400 text-sm leading-relaxed">
//                   {event.description}
//                 </p>
//               </div>

//               {/* ATTENDEES */}
//               <div className="mt-10">
//                 <div className="flex items-center justify-between mb-5">
//                   <h2 className="text-lg font-semibold">People Attending</h2>

//                   <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl">
//                     <p className="text-sm text-zinc-300">
//                       {attendees.length} Going
//                     </p>
//                   </div>
//                 </div>

//                 <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl">
//                   <div className="max-h-64 overflow-y-auto">
//                     <table className="w-full text-left">
//                       <thead className="sticky top-0 bg-zinc-900 border-b border-zinc-800">
//                         <tr>
//                           <th className="p-3 text-sm text-zinc-400">S.No</th>
//                           <th className="p-3 text-sm text-zinc-400">Name</th>
//                         </tr>
//                       </thead>

//                       <tbody>
//                         {attendees.length > 0 ? (
//                           attendees.map((item, index) => (
//                             <tr
//                               key={item._id}
//                               className="border-b border-zinc-800"
//                             >
//                               <td className="p-3 text-sm text-white">
//                                 {index + 1}
//                               </td>
//                               <td className="p-3 text-sm text-white">
//                                 {item?.userId?.firstName}{" "}
//                                 {item?.userId?.lastName}
//                               </td>
//                             </tr>
//                           ))
//                         ) : (
//                           <tr>
//                             <td
//                               colSpan="2"
//                               className="p-4 text-center text-zinc-500 text-sm"
//                             >
//                               No attendees yet
//                             </td>
//                           </tr>
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT PANEL (UNCHANGED) */}
//             <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 h-fit">
//               <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
//                 <p className="text-sm">{event.address}</p>
//               </div>

//               <div className="flex items-center justify-between py-4 border-b border-zinc-800">
//                 <p className="text-sm">
//                   Gates open at {formatTime(event.eventTime)}
//                 </p>
//               </div>

//               <div className="flex items-center justify-between mt-6">
//                 <p className="text-lg font-semibold">₹{event.price}</p>

//                 {!alreadyPurchased ? (
//                   <button
//                     onClick={() => setShowModal(true)}
//                     className="bg-white text-black px-5 py-2 cursor-pointer rounded-xl font-medium"
//                   >
//                     Book Tickets
//                   </button>
//                 ) : (
//                   <p className="text-green-500 font-semibold">Purchased</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* MODALS (UNCHANGED) */}
//         {showModal && (
//           <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//             <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[90%] max-w-md">
//               <h2 className="text-lg font-semibold mb-3">Confirm Purchase</h2>

//               <p className="text-zinc-400 text-sm mb-6">
//                 Are you sure you want to book this event?
//               </p>

//               <div className="flex justify-end gap-3">
//                 <button
//                   onClick={() => setShowModal(false)}
//                   className="px-4 py-2 rounded-lg bg-zinc-800"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   onClick={handlePurchase}
//                   className="px-4 py-2 rounded-lg bg-white text-black"
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {successPopup && (
//           <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//             <div className="bg-zinc-900 border border-green-600 rounded-2xl p-6 w-[90%] max-w-sm">
//               <h2 className="text-center text-xl font-semibold text-green-500">
//                 Booking Successful
//               </h2>

//               <p className="text-center text-sm text-zinc-400 mt-2">
//                 Your ticket has been booked successfully.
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
//     </AdminLayout>
//   );
// }





import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import AdminLayout from "../../../../admin-layout";
import Loader from "../../../../components/Loading";
import { useEventStore } from "../../../../store/eventsStore";
import { usePurchaseStore } from "../../../../store/purchaseStore";
import { toast } from "react-toastify";
import BackButton from "../../../../components/BackButton";

export default function EventDetails() {
  const { id } = useParams();

  const { getEventDetailsById } = useEventStore();

  const { purchaseEvent, getUserPurchases, getAdminPurchases, purchases } =
    usePurchaseStore();

  const [event, setEvent] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [successPopup, setSuccessPopup] = useState(false);
  const [alreadyPurchased, setAlreadyPurchased] = useState(false);

  const [attendees, setAttendees] = useState([]);

  const isFetchingRef = useRef(false);

  const eventFetchedRef = useRef(false);

 useEffect(() => {
   if (eventFetchedRef.current) return;

   const fetchEvent = async () => {
     try {
       eventFetchedRef.current = true;

       const data = await getEventDetailsById(id);

       setEvent(data?.data || data);
     } catch (err) {
       console.error("Failed to fetch event:", err);
     }
   };

   if (id) fetchEvent();
 }, [id]);

  
  useEffect(() => {
    if (!event?._id) return;

    const run = async () => {
      try {
        // prevent duplicate execution
        if (isFetchingRef.current) return;
        isFetchingRef.current = true;

        const user = JSON.parse(localStorage.getItem("user"));

        if (user?._id) {
          const res = await getUserPurchases(user._id);

          const userPurchases = res?.data || [];

          const isPurchased = userPurchases.some(
            (p) => p?.eventId?._id?.toString() === event?._id?.toString(),
          );

          setAlreadyPurchased(isPurchased);
        }

        await getAdminPurchases(1, 1000);
      } catch (err) {
        console.log(err);
      } finally {
        isFetchingRef.current = false;
      }
    };

    run();
  }, [event?._id]);


  useEffect(() => {
    if (event?._id && purchases?.length > 0) {
      const filtered = purchases.filter(
        (item) => item?.eventId?._id?.toString() === event?._id?.toString(),
      );

      setAttendees(filtered);
    }
  }, [event, purchases]);

  const formatDate = (value) => {
    const d = new Date(value);
    if (isNaN(d)) return "";
    return d.toDateString();
  };

  const formatTime = (value) => {
    if (!value) return "";

    if (typeof value === "string") return value;

    const d = new Date(value);
    if (isNaN(d)) return "";

    return d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handlePurchase = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const payload = {
        eventId: event._id,
        userId,
        title: event.title,
        eventPrice: event.price,
        eventDate: event.eventDate,
        eventTime: event.eventTime,
      };

      const res = await purchaseEvent(payload);

      setShowModal(false);
      setSuccessPopup(true);
      setAlreadyPurchased(true);

      // refresh admin list once (safe)
      await getAdminPurchases(1, 1000);

      toast.success(res?.message || "🎉 Ticket booked successfully!");

      setTimeout(() => {
        setSuccessPopup(false);
      }, 2000);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || err?.message || "Purchase failed",
      );
    }
  };

  if (!event) {
    return (
      <AdminLayout title={"Event Details"} desc={"event descriptions"}>
        <Loader />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={""} desc={""}>
      <div className="dashboard-header px-10 flex items-start justify-between">
        <div>
          <h1 className="text-xl md:text-3xl font-semibold">Event Details</h1>
        </div>

        <BackButton />
      </div>

      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-zinc-800">
            <img
              src={
                event.photo
                  ? `http://localhost:4000/uploads/images/${event.photo}`
                  : ""
              }
              className="w-full h-[220px] md:h-[420px] object-cover"
              alt="event"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
              <h1 className="text-xl md:text-3xl font-semibold">
                {event.title}
              </h1>

              <p className="text-blue-400 text-sm mt-2">
                {formatDate(event.eventDate)} | {formatTime(event.eventTime)}
              </p>

              <div className="mt-6">
                <h2 className="text-lg font-semibold mb-2">About</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* ATTENDEES */}
              <div className="mt-10">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold">People Attending</h2>

                  <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl">
                    <p className="text-sm text-zinc-300">
                      {attendees.length} Attending
                    </p>
                  </div>
                </div>

                <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl">
                  <div className="max-h-64 overflow-y-auto">
                    <table className="w-full text-left">
                      <thead className="sticky top-0 bg-zinc-900 border-b border-zinc-800">
                        <tr>
                          <th className="p-3 text-sm text-zinc-400">S.No</th>
                          <th className="p-3 text-sm text-zinc-400">User Name</th>
                          <th className="p-3 text-sm text-zinc-400">User Email</th>
                        </tr>
                      </thead>

                      <tbody>
                        {attendees.length > 0 ? (
                          attendees.map((item, index) => (
                            <tr
                              key={item._id}
                              className="border-b border-zinc-800"
                            >
                              <td className="p-3 text-sm text-white">
                                {index + 1}
                              </td>

                              <td className="p-3 text-sm text-white">
                                {item?.userId?.firstName}{" "}
                                {item?.userId?.lastName}
                              </td>

                              <td className="p-3 text-sm text-zinc-300">
                                {item?.userId?.email || "N/A"}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan="3"
                              className="p-4 text-center text-zinc-500 text-sm"
                            >
                              No attendees yet
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL (UNCHANGED) */}
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 h-fit">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <p className="text-sm">{event.address}</p>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-zinc-800">
                <p className="text-sm">
                  Gates open at {formatTime(event.eventTime)}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6">
                <p className="text-lg font-semibold">₹{event.price}</p>

                {!alreadyPurchased ? (
                  <button
                    onClick={() => setShowModal(true)}
                    className="bg-white text-black px-5 py-2 cursor-pointer rounded-xl font-medium"
                  >
                    Book Tickets
                  </button>
                ) : (
                  <p className="text-green-500 font-semibold">Purchased</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MODALS (UNCHANGED) */}
        {showModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[90%] max-w-md">
              <h2 className="text-lg font-semibold mb-3">Confirm Purchase</h2>

              <p className="text-zinc-400 text-sm mb-6">
                Are you sure you want to book this event?
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-zinc-800"
                >
                  Cancel
                </button>

                <button
                  onClick={handlePurchase}
                  className="px-4 py-2 rounded-lg bg-white text-black"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {successPopup && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-zinc-900 border border-green-600 rounded-2xl p-6 w-[90%] max-w-sm">
              <h2 className="text-center text-xl font-semibold text-green-500">
                Booking Successful
              </h2>

              <p className="text-center text-sm text-zinc-400 mt-2">
                Your ticket has been booked successfully.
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
    </AdminLayout>
  );
}


