// import React, { useEffect, useState, useRef } from "react";
// import EventCard from "../../../../components/EventsCard";
// import Loader from "../../../../components/Loading";
// import AdminLayout from "../../../../admin-layout";
// import { Link, useNavigate } from "react-router-dom";
// import { useEventStore } from "../../../../store/eventsStore";

// export default function EventList() {
//   const { listEventsForAdmin, loading, deleteEventById } = useEventStore();

//   const [initialLoading, setInitialLoading] = useState(true);

//   const [events, setEvents] = useState([]);
//   const [allEvents, setAllEvents] = useState([]);

//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const pageSize = 9;

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("upcoming");
//   const [subFilter, setSubFilter] = useState("all");

//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   const [loadingMore, setLoadingMore] = useState(false);

//   const navigate = useNavigate();

//   const isFetchingRef = useRef(false);

//   // DELETE EVENT
//   const handleDelete = async (id) => {
//     try {
//       await deleteEventById(id);
//       setEvents((prev) => prev.filter((event) => event._id !== id));
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // LOAD EVENTS (ONLY FIXED HERE)
//   const loadEvents = async (pageNum = 1) => {
//     if (isFetchingRef.current) return;

//     try {
//       isFetchingRef.current = true;

//       setLoadingMore(true);

//       const res = await listEventsForAdmin(filter, pageNum, pageSize, {
//         search,
//         subFilter,
//         fromDate,
//         toDate,
//       });

//       const newEvents = res?.data || [];

//       setEvents((prev) =>
//         pageNum === 1 ? newEvents : [...prev, ...newEvents],
//       );

//       if (newEvents.length < pageSize) {
//         setHasMore(false);
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoadingMore(false);
//       setInitialLoading(false);
//       isFetchingRef.current = false;
//     }
//   };

//   // FILTER CHANGE RELOAD (ONLY SMALL GUARD ADDED)
//   useEffect(() => {
//     const delay = setTimeout(() => {
//       setEvents([]);
//       setPage(1);
//       setHasMore(true);
//       setInitialLoading(true);

//       if (!isFetchingRef.current) {
//         loadEvents(1);
//       }
//     }, 400);

//     return () => clearTimeout(delay);
//   }, [filter, search, subFilter, fromDate, toDate]);

//   // INFINITE SCROLL (ONLY SMALL GUARD ADDED)
//   useEffect(() => {
//     const scrollContainer = document.querySelector("main");
//     if (!scrollContainer) return;

//     let timeout;

//     const handleScroll = () => {
//       if (timeout) return;

//       timeout = setTimeout(() => {
//         const scrollTop = scrollContainer.scrollTop;
//         const windowHeight = scrollContainer.clientHeight;
//         const docHeight = scrollContainer.scrollHeight;

//         const nearBottom = scrollTop + windowHeight >= docHeight - 200;

//         if (
//           nearBottom &&
//           !loadingMore &&
//           hasMore &&
//           !initialLoading &&
//           !isFetchingRef.current
//         ) {
//           const nextPage = page + 1;
//           setPage(nextPage);
//           loadEvents(nextPage);
//         }

//         timeout = null;
//       }, 300);
//     };

//     scrollContainer.addEventListener("scroll", handleScroll);

//     return () => scrollContainer.removeEventListener("scroll", handleScroll);
//   }, [page, loadingMore, hasMore, initialLoading]);

//   const clearFilters = () => {
//     setSearch("");
//     setFilter("upcoming");
//     setSubFilter("all");
//     setFromDate("");
//     setToDate("");
//   };

//   return (
//     <AdminLayout
//       title={"Events"}
//       desc={"All events"}
//       headerRight={
//         <div className="flex items-center gap-3">
//           <button
//             onClick={() => navigate("/dashboard")}
//             className="px-5 py-2.5 rounded-lg bg-[#1e293b] border border-gray-700 text-gray-200 hover:bg-[#273449] cursor-pointer"
//           >
//             ← Back
//           </button>

//           <Link
//             to="/dashboard/events/create"
//             className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white cursor-pointer"
//           >
//             + Create Event
//           </Link>
//         </div>
//       }
//     >
//       <div className="text-white px-4 md:px-6 py-6 md:py-8">
//         {/* FILTER UI (UNCHANGED) */}
//         <div className="bg-[#111827] border border-gray-800 rounded-2xl p-4 md:p-5 mb-8 shadow-xl">
//           <div className="flex justify-between mb-5">
//             <div>
//               <h2 className="text-xl font-semibold">Filter Events</h2>
//               <p className="text-sm text-gray-400">
//                 Search, sort and manage your events
//               </p>
//             </div>

//             {(search ||
//               filter !== "upcoming" ||
//               subFilter !== "all" ||
//               fromDate ||
//               toDate) && (
//               <button
//                 onClick={clearFilters}
//                 className="px-4 py-2 rounded-xl bg-red-500/10 text-red-300 cursor-pointer"
//               >
//                 Clear Filters
//               </button>
//             )}
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <input
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search by title..."
//               className="bg-[#1e293b] p-3 rounded-xl text-white w-full"
//             />

//             <select
//               value={filter}
//               onChange={(e) => {
//                 setFilter(e.target.value);

//                 if (e.target.value === "expired") {
//                   setSubFilter("allExpired");
//                 } else {
//                   setSubFilter("all");
//                 }
//               }}
//               className="bg-[#1e293b] p-3 rounded-xl text-white w-full cursor-pointer"
//             >
//               <option value="upcoming">Upcoming Events</option>
//               <option value="expired">Expired Events</option>
//             </select>

//             <select
//               value={subFilter}
//               onChange={(e) => setSubFilter(e.target.value)}
//               className="bg-[#1e293b] p-3 rounded-xl text-white w-full cursor-pointer"
//             >
//               {filter === "expired" ? (
//                 <>
//                   <option value="allExpired">All Expired Events</option>
//                 </>
//               ) : (
//                 <>
//                   <option value="all">All Events</option>
//                   <option value="trending">Trending Events</option>
//                   <option value="active">Active Events</option>
//                   <option value="inactive">Inactive Events</option>
//                 </>
//               )}
//             </select>

//             <div className="grid grid-cols-2 gap-2">
//               <input
//                 type="date"
//                 value={fromDate}
//                 onChange={(e) => setFromDate(e.target.value)}
//                 className="bg-[#1e293b] p-3 rounded-xl text-white cursor-pointer"
//               />

//               <input
//                 type="date"
//                 value={toDate}
//                 onChange={(e) => setToDate(e.target.value)}
//                 className="bg-[#1e293b] p-3 rounded-xl text-white cursor-pointer"
//               />
//             </div>
//           </div>
//         </div>

//         {/* EVENTS */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {events.map((event) => (
//             <EventCard
//               key={event._id}
//               id={event._id}
//               detailURL={`/dashboard/events/details/${event._id}`}
//               editURL={`/dashboard/events/edit/${event._id}`}
//               image={
//                 event.photo
//                   ? `http://localhost:4000/uploads/images/${event.photo}`
//                   : ""
//               }
//               eventDate={new Date(event.eventDate).toLocaleDateString()}
//               eventTime={event.eventTime}
//               title={event.title}
//               address={event.address}
//               price={event.price}
//               isAction={true}
//               onClickDelete={() => handleDelete(event._id)}
//               status={event.status}
//               isTrending={event.isTrending}
//             />
//           ))}
//         </div>

//         {/* LOADER */}
//         {initialLoading && (
//           <div className="flex justify-center items-center py-10">
//             <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         )}

//         {loadingMore && (
//           <div className="flex justify-center items-center py-6">
//             <div className="w-6 h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         )}
//       </div>
//     </AdminLayout>
//   );
// }





import React, { useEffect, useState, useRef } from "react";
import EventCard from "../../../../components/EventsCard";
import Loader from "../../../../components/Loading";
import AdminLayout from "../../../../admin-layout";
import { Link, useNavigate } from "react-router-dom";
import { useEventStore } from "../../../../store/eventsStore";

export default function EventList() {
  const { listEventsForAdmin, loading, deleteEventById } = useEventStore();



  const [events, setEvents] = useState([]);
  const [allEvents, setAllEvents] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 9;

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("upcoming");
  const [subFilter, setSubFilter] = useState("all");

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [loadingMore, setLoadingMore] = useState(false);

  const navigate = useNavigate();

  const isFetchingRef = useRef(false);

  // DELETE EVENT
  const handleDelete = async (id) => {
    try {
      await deleteEventById(id);
      setEvents((prev) => prev.filter((event) => event._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // LOAD EVENTS (ONLY FIXED HERE)
  const loadEvents = async (pageNum = 1) => {
    if (isFetchingRef.current) return;

    try {
      isFetchingRef.current = true;

      setLoadingMore(true);

      const res = await listEventsForAdmin(filter, pageNum, pageSize, {
        search,
        subFilter,
        fromDate,
        toDate,
      });

      const newEvents = res?.data || [];

      setEvents((prev) =>
        pageNum === 1 ? newEvents : [...prev, ...newEvents],
      );

      if (newEvents.length < pageSize) {
        setHasMore(false);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingMore(false);
      isFetchingRef.current = false;
    }
  };

  // FILTER CHANGE RELOAD (ONLY SMALL GUARD ADDED)
  useEffect(() => {
    const delay = setTimeout(() => {
      setEvents([]);
      setPage(1);
      setHasMore(true);

      if (!isFetchingRef.current) {
        loadEvents(1);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [filter, search, subFilter, fromDate, toDate]);

  // INFINITE SCROLL (ONLY SMALL GUARD ADDED)
  useEffect(() => {
    const scrollContainer = document.querySelector("main");
    if (!scrollContainer) return;

    let timeout;

    const handleScroll = () => {
      if (timeout) return;

      timeout = setTimeout(() => {
        const scrollTop = scrollContainer.scrollTop;
        const windowHeight = scrollContainer.clientHeight;
        const docHeight = scrollContainer.scrollHeight;

        const nearBottom = scrollTop + windowHeight >= docHeight - 200;

        if (
          nearBottom &&
          !loadingMore &&
          hasMore &&
          !loading &&
          !isFetchingRef.current
        ) {
          const nextPage = page + 1;
          setPage(nextPage);
          loadEvents(nextPage);
        }

        timeout = null;
      }, 300);
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, [page, loadingMore, hasMore, loading]);

  const clearFilters = () => {
    setSearch("");
    setFilter("upcoming");
    setSubFilter("all");
    setFromDate("");
    setToDate("");
  };

  return (
    <AdminLayout
      title={"Events"}
      desc={""}
      headerRight={
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="px-5 py-2.5 rounded-lg bg-[#1e293b] border border-gray-700 text-gray-200 hover:bg-[#273449] cursor-pointer"
          >
            ← Back
          </button>

          <Link
            to="/dashboard/events/create"
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white cursor-pointer"
          >
            + Create Event
          </Link>
        </div>
      }
    >
      <div className="text-white px-4 md:px-6 py-6 md:py-8">
        {/* FILTER UI (UNCHANGED) */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-4 md:p-5 mb-8 shadow-xl">
          <div className="flex justify-between mb-5">
            <div>
              <h2 className="text-xl font-semibold">Filter Events</h2>
              <p className="text-sm text-gray-400">
                Search, sort and manage your events
              </p>
            </div>

            {(search ||
              filter !== "upcoming" ||
              subFilter !== "all" ||
              fromDate ||
              toDate) && (
              <button
                onClick={clearFilters}
                className="px-4 py-2 rounded-xl bg-red-500/10 text-red-300 cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title..."
              className="bg-[#1e293b] p-3 rounded-xl text-white w-full"
            />

            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);

                if (e.target.value === "expired") {
                  setSubFilter("allExpired");
                } else {
                  setSubFilter("all");
                }
              }}
              className="bg-[#1e293b] p-3 rounded-xl text-white w-full cursor-pointer"
            >
              <option value="upcoming">Upcoming Events</option>
              <option value="expired">Expired Events</option>
            </select>

            <select
              value={subFilter}
              onChange={(e) => setSubFilter(e.target.value)}
              className="bg-[#1e293b] p-3 rounded-xl text-white w-full cursor-pointer"
            >
              {filter === "expired" ? (
                <>
                  <option value="allExpired">All Expired Events</option>
                </>
              ) : (
                <>
                  <option value="all">All Events</option>
                  <option value="trending">Trending Events</option>
                  <option value="active">Active Events</option>
                  <option value="inactive">Inactive Events</option>
                </>
              )}
            </select>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="bg-[#1e293b] p-3 rounded-xl text-white cursor-pointer"
              />

              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="bg-[#1e293b] p-3 rounded-xl text-white cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* EVENTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard
              key={event._id}
              id={event._id}
              detailURL={`/dashboard/events/details/${event._id}`}
              editURL={`/dashboard/events/edit/${event._id}`}
              image={
                event.photo
                  ? `http://localhost:4000/uploads/images/${event.photo}`
                  : ""
              }
              eventDate={new Date(event.eventDate).toLocaleDateString()}
              eventTime={event.eventTime}
              title={event.title}
              address={event.address}
              price={event.price}
              isAction={true}
              onClickDelete={() => handleDelete(event._id)}
              status={event.status}
              isTrending={event.isTrending}
            />
          ))}
        </div>

        {/* LOADER */}
        {/* LOADER */}
        {loading && !loadingMore && (
          <div className="flex justify-center items-center py-10">
            <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {loadingMore && (
          <div className="flex justify-center items-center py-6">
            <div className="w-6 h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* NO MORE EVENTS */}
        {!hasMore && events.length > 0 && !loadingMore && (
          <div className="text-center py-8 text-gray-400 text-sm">
            No more events
          </div>
        )}
      </div>
    </AdminLayout>
  );
}


