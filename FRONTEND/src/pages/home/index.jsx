// import React, { useEffect, useState, useRef } from "react";
// import Layout from "../../layout";
// import Loader from "../../components/Loading";
// import BannerSlider from "./sections/BannerSlider";
// import Upcomingevents from "./sections/UpcomingEvents";
// import { useEventStore } from "../../store/eventsStore";

// const Home = () => {
//   const { fetchTrendingEvents } = useEventStore();
//   const [hasTrending, setHasTrending] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const [page, setPage] = useState(1);
//   const pageSize = 9;
//   const [loadingMore, setLoadingMore] = useState(false);
//  const fetchedRef = useRef(false);
// useEffect(() => {
//   if (fetchedRef.current) return;

//   const checkTrending = async () => {
//     try {
//       fetchedRef.current = true;

//       console.log("🚀 Fetching trending events...");

//       const data = await fetchTrendingEvents();

//       const normalizeEvent = (event) => ({
//         ...event,
//         isTrending: event.isTrending === true || event.isTrending === "true",
//         status: String(event.status).toLowerCase().trim(),
//         eventDate: new Date(event.eventDate),
//       });

//       const normalized = (data || []).map(normalizeEvent);

//       const today = new Date();
//       today.setHours(0, 0, 0, 0);

//       const filtered = normalized.filter((event) => {
//         const isTrending =
//           event.isTrending === true ||
//           event.isTrending === "true" ||
//           event.isTrending === "True";

//         const statusOk = String(event.status).toLowerCase().trim() === "active";

//         const eventDay = new Date(event.eventDate);
//         eventDay.setHours(0, 0, 0, 0);

//         const isFutureOrToday = eventDay >= today;

//         return isTrending && statusOk && isFutureOrToday;
//       });

//       setHasTrending(filtered.length > 0);
//     } catch (error) {
//       console.error("❌ ERROR:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   checkTrending();
// }, []);

//   useEffect(() => {
//     const scrollContainer = document.querySelector("main");

//     if (!scrollContainer) return;

//     const handleScroll = () => {
//       const scrollTop = scrollContainer.scrollTop;
//       const windowHeight = scrollContainer.clientHeight;
//       const docHeight = scrollContainer.scrollHeight;

//       const nearBottom = scrollTop + windowHeight >= docHeight - 200;

//       if (nearBottom && !loadingMore) {
//         setLoadingMore(true);

//         setTimeout(() => {
//           setPage((prev) => prev + 1);
//           setLoadingMore(false);
//         }, 500);
//       }
//     };

//     scrollContainer.addEventListener("scroll", handleScroll);

//     return () => scrollContainer.removeEventListener("scroll", handleScroll);
//   }, [loadingMore]);

//   if (loading) {
//     return (
//       <Layout>
//         <Loader />
//       </Layout>
//     );
//   }

//   return (
//     <Layout>
//       <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
//         {hasTrending && (
//           <>
//             <h1 className="text-xl font-semibold mb-4">Trending Events</h1>
//             <BannerSlider />
//           </>
//         )}
//         <div className="my-8" />

//         <h1 className="text-xl font-semibold mb-4">Upcoming Events</h1>
//         <Upcomingevents />

//         {loadingMore && (
//           <p className="text-center text-gray-400 mt-6">
//             Loading more events...
//           </p>
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Home;







import React, { useEffect, useState, useRef } from "react";
import Layout from "../../layout";
import Loader from "../../components/Loading";
import BannerSlider from "./sections/BannerSlider";
import Upcomingevents from "./sections/UpcomingEvents";
import { useEventStore } from "../../store/eventsStore";

const Home = () => {
 const { fetchAllTrendingEvents } = useEventStore();
  const [hasTrending, setHasTrending] = useState(false);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const pageSize = 9;
  const [loadingMore, setLoadingMore] = useState(false);
  const fetchedRef = useRef(false);
  useEffect(() => {
    if (fetchedRef.current) return;

    const checkTrending = async () => {
      try {
        fetchedRef.current = true;

        console.log("🚀 Fetching trending events...");

      const data = await fetchAllTrendingEvents(); 

        const normalizeEvent = (event) => ({
          ...event,
          isTrending: event.isTrending === true || event.isTrending === "true",
          status: String(event.status).toLowerCase().trim(),
          eventDate: new Date(event.eventDate),
        });

        const normalized = (data || []).map(normalizeEvent);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const filtered = normalized.filter((event) => {
          const isTrending =
            event.isTrending === true ||
            event.isTrending === "true" ||
            event.isTrending === "True";

          const statusOk =
            String(event.status).toLowerCase().trim() === "active";

          const eventDay = new Date(event.eventDate);
          eventDay.setHours(0, 0, 0, 0);

          const isFutureOrToday = eventDay >= today;

          return isTrending && statusOk && isFutureOrToday;
        });

        setHasTrending(filtered.length > 0);
      } catch (error) {
        console.error("❌ ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    checkTrending();
  }, []);

  useEffect(() => {
    const scrollContainer = document.querySelector("main");

    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      const windowHeight = scrollContainer.clientHeight;
      const docHeight = scrollContainer.scrollHeight;

      const nearBottom = scrollTop + windowHeight >= docHeight - 200;

      if (nearBottom && !loadingMore) {
        setLoadingMore(true);

        setTimeout(() => {
          setPage((prev) => prev + 1);
          setLoadingMore(false);
        }, 500);
      }
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, [loadingMore]);

  if (loading) {
    return (
      <Layout>
        <Loader />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-6 py-6">
        {hasTrending && (
          <>
            <h1 className="text-xl font-semibold mb-4">Trending Events</h1>
            <BannerSlider />
          </>
        )}
        <div className="my-8" />

        <h1 className="text-xl font-semibold mb-4">Upcoming Events</h1>
        <Upcomingevents />

        {loadingMore && (
          <p className="text-center text-gray-400 mt-6">
            Loading more events...
          </p>
        )}
      </div>
    </Layout>
  );
};

export default Home;



