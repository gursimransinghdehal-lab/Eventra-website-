// import React, { useEffect, useState } from "react";
// import EventCard from "../../../components/EventsCard";
// import Loader from "../../../components/Loading";
// import { useEventStore } from "../../../store/eventsStore";

// export default function Upcomingevents() {
//   const { listEventsForAdmin } = useEventStore();

//   const [events, setEvents] = useState([]);

//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   const fetchEvents = async () => {
//     try {
//       const res = await listEventsForAdmin("", 1, 50);
//       const allEvents = res?.data || [];

//       const today = new Date();
//       today.setHours(0, 0, 0, 0);

//       const upcoming = allEvents.filter((e) => {
//         if (!e.eventDate) return false;

//         const date = new Date(e.eventDate);
//         if (isNaN(date.getTime())) return false;

//         date.setHours(0, 0, 0, 0);

//         const isActive = e.status === "active" || e.status !== "inactive";

//         return date >= today && isActive;
//       });

//       setEvents(upcoming);
//     } catch (err) {
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredEvents = events.filter((event) => {
//     const eventDate = new Date(event.eventDate);
//     eventDate.setHours(0, 0, 0, 0);

//     let pass = true;

//     if (fromDate) {
//       const from = new Date(fromDate);
//       from.setHours(0, 0, 0, 0);
//       pass = pass && eventDate >= from;
//     }

//     if (toDate) {
//       const to = new Date(toDate);
//       to.setHours(0, 0, 0, 0);
//       pass = pass && eventDate <= to;
//     }

//     return pass;
//   });

//   if (loading) {
//     return (
//       <div className="mt-8 flex items-center justify-center py-20">
//         <Loader />
//       </div>
//     );
//   }

//   return (
//     <div className="mt-8">
//       {/* FILTER UI */}
//       <div className="flex flex-col sm:flex-row gap-4 mb-6">
//         <div>
//           <label className="text-sm cursor-pointer text-gray-300">
//             From Date
//           </label>
//           <input
//             type="date"
//             className="block p-2 rounded cursor-pointer bg-slate-800 text-white"
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//           />
//         </div>

//         <div>
//           <label className="text-sm  cursor-pointer text-gray-300">
//             To Date
//           </label>
//           <input
//             type="date"
//             className="block p-2 cursor-pointer rounded bg-slate-800 text-white"
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//           />
//         </div>

//         <button
//           className="bg-blue-600 cursor-pointer px-4 py-2 rounded text-white h-fit self-end"
//           onClick={() => {
//             setFromDate("");
//             setToDate("");
//           }}
//         >
//           Clear
//         </button>
//       </div>

//       {/* EVENTS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredEvents.length > 0 ? (
//           filteredEvents.map((event) => (
//             <EventCard
//               key={event._id}
//               id={event._id}
//               detailURL={`/events/details/${event._id}`}
//               image={
//                 event.photo
//                   ? `http://localhost:4000/uploads/images/${event.photo}`
//                   : ""
//               }
//               eventDate={new Date(event.eventDate).toDateString()}
//               eventTime={event.eventTime}
//               title={event.title}
//               address={event.address}
//               price={event.price}
//             />
//           ))
//         ) : (
//           <p className="text-gray-400">No Events Found</p>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState, useRef } from "react";
import EventCard from "../../../components/EventsCard";
import Loader from "../../../components/Loading";
import { useEventStore } from "../../../store/eventsStore";

export default function Upcomingevents() {
  const { listEventsForAdmin } = useEventStore();

  const [events, setEvents] = useState([]);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [loading, setLoading] = useState(true);
 const fetchedRef = useRef(false);
  useEffect(() => {
    if (fetchedRef.current) return;

    fetchedRef.current = true;
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await listEventsForAdmin("", 1, 50);
      const allEvents = res?.data || [];

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcoming = allEvents.filter((e) => {
        if (!e.eventDate) return false;

        const date = new Date(e.eventDate);
        if (isNaN(date.getTime())) return false;

        date.setHours(0, 0, 0, 0);

        const isActive = e.status === "active" || e.status !== "inactive";

        return date >= today && isActive;
      });

      setEvents(upcoming);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter((event) => {
    const eventDate = new Date(event.eventDate);
    eventDate.setHours(0, 0, 0, 0);

    let pass = true;

    if (fromDate) {
      const from = new Date(fromDate);
      from.setHours(0, 0, 0, 0);
      pass = pass && eventDate >= from;
    }

    if (toDate) {
      const to = new Date(toDate);
      to.setHours(0, 0, 0, 0);
      pass = pass && eventDate <= to;
    }

    return pass;
  });

  if (loading) {
    return (
      <div className="mt-8 flex items-center justify-center py-20">
        <Loader />
      </div>
    );
  }

  return (
    <div className="mt-8">
      {/* FILTER UI */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div>
          <label className="text-sm cursor-pointer text-gray-300">
            From Date
          </label>
          <input
            type="date"
            className="block p-2 rounded cursor-pointer bg-slate-800 text-white"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm  cursor-pointer text-gray-300">
            To Date
          </label>
          <input
            type="date"
            className="block p-2 cursor-pointer rounded bg-slate-800 text-white"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>

        <button
          className="bg-blue-600 cursor-pointer px-4 py-2 rounded text-white h-fit self-end"
          onClick={() => {
            setFromDate("");
            setToDate("");
          }}
        >
          Clear
        </button>
      </div>

      {/* EVENTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard
              key={event._id}
              id={event._id}
              detailURL={`/events/details/${event._id}`}
              image={
                event.photo
                  ? `http://localhost:4000/uploads/images/${event.photo}`
                  : ""
              }
              eventDate={new Date(event.eventDate).toDateString()}
              eventTime={event.eventTime}
              title={event.title}
              address={event.address}
              price={event.price}
            />
          ))
        ) : (
          <p className="text-gray-400">No Events Found</p>
        )}
      </div>
    </div>
  );
}