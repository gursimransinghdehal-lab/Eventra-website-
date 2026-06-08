// import React, { useEffect, useState, useRef } from "react";;
// import AdminLayout from "../../../admin-layout";
// import Loader from "../../../components/Loading";
// import DashboardCard from "./components/DashboardCard";

// import { useEventStore } from "../../../store/eventsStore";
// import { UsersStore } from "../../../store/userStore";
// import { usePurchaseStore } from "../../../store/purchaseStore";

// export default function Dashboard() {
//   const { listEventsForAdmin } = useEventStore();
//   const { fetchUsers } = UsersStore();
//   const { getAdminPurchases } = usePurchaseStore();

//   const [loading, setLoading] = useState(true);
//   const hasFetched = useRef(false);

//   // EVENTS STATS
//   const [eventStats, setEventStats] = useState([
//     { title: "Total Events", count: 0 },
//     { title: "Trending Events", count: 0 },
//     { title: "Active Events", count: 0 },
//     { title: "Inactive Events", count: 0 },
//     { title: "Expired Events", count: 0 },
//   ]);

//   // USERS STATS
//   const [userStats, setUserStats] = useState([
//     { title: "Total Users", count: 0 },
//     { title: "Active Users", count: 0 },
//     { title: "Inactive Users", count: 0 },
//   ]);

//   // PURCHASE STATS
//   const [purchaseStats, setPurchaseStats] = useState({
//     totalPurchases: 0,
//     totalRevenue: 0,

//     todayPurchases: 0,
//     todayRevenue: 0,

//     weekPurchases: 0,
//     weekRevenue: 0,

//     monthPurchases: 0,
//     monthRevenue: 0,

//     yearPurchases: 0,
//     yearRevenue: 0,
//   });

// useEffect(() => {
//   if (hasFetched.current) return;

//   hasFetched.current = true;
//   loadDashboardData();
// }, []);

//   const loadDashboardData = async () => {
//     try {
//       const purchasesRes = await getAdminPurchases(1, 1000);

//       const purchases = purchasesRes?.data || [];
//       const now = new Date();

//       // WEEK
//       const startOfWeek = new Date(now);
//       const day = now.getDay();
//       const diff = day === 0 ? -6 : 1 - day;

//       startOfWeek.setDate(now.getDate() + diff);
//       startOfWeek.setHours(0, 0, 0, 0);

//       const endOfWeek = new Date(startOfWeek);
//       endOfWeek.setDate(startOfWeek.getDate() + 6);
//       endOfWeek.setHours(23, 59, 59, 999);

//       // MONTH
//       const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
//       const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
//       endOfMonth.setHours(23, 59, 59, 999);

//       // YEAR
//       const startOfYear = new Date(now.getFullYear(), 0, 1);
//       const endOfYear = new Date(now.getFullYear(), 11, 31);
//       endOfYear.setHours(23, 59, 59, 999);

//       // TODAY (ADDED)
//       const startOfToday = new Date(now);
//       startOfToday.setHours(0, 0, 0, 0);

//       const endOfToday = new Date(now);
//       endOfToday.setHours(23, 59, 59, 999);

//       const getRevenue = (list) =>
//         list.reduce((sum, p) => sum + (p.eventPrice || 0), 0);

//       // FILTERS
//       const todayList = purchases.filter((p) => {
//         const d = new Date(p.createdAt);
//         return d >= startOfToday && d <= endOfToday;
//       });

//       const weekList = purchases.filter((p) => {
//         const d = new Date(p.createdAt);
//         return d >= startOfWeek && d <= endOfWeek;
//       });

//       const monthList = purchases.filter((p) => {
//         const d = new Date(p.createdAt);
//         return d >= startOfMonth && d <= endOfMonth;
//       });

//       const yearList = purchases.filter((p) => {
//         const d = new Date(p.createdAt);
//         return d >= startOfYear && d <= endOfYear;
//       });

//       // PURCHASE STATS (ONLY ONCE)
//       setPurchaseStats({
//         totalPurchases: purchases.length,
//         totalRevenue: getRevenue(purchases),

//         todayPurchases: todayList.length,
//         todayRevenue: getRevenue(todayList),

//         weekPurchases: weekList.length,
//         weekRevenue: getRevenue(weekList),

//         monthPurchases: monthList.length,
//         monthRevenue: getRevenue(monthList),

//         yearPurchases: yearList.length,
//         yearRevenue: getRevenue(yearList),
//       });

//       // EVENTS
//       // EVENTS (ONLY ONE API CALL)
//       const allEventsRes = await listEventsForAdmin("", 1, 1000);
//       const allEvents = allEventsRes?.data || [];

//       // ACTIVE
//       const activeEventsList = allEvents.filter((e) => {
//         if (!(e.status === true || e.status === "active")) return false;
//         if (!e.eventDate) return false;
//         return new Date(e.eventDate) >= now;
//       });

//       // INACTIVE
//       const inactiveEventsList = allEvents.filter((e) => {
//         if (!(e.status === false || e.status === "inactive")) return false;
//         if (!e.eventDate) return false;
//         return new Date(e.eventDate) >= now;
//       });

//       // TRENDING
//       const trendingEventsList = allEvents.filter(
//         (e) =>
//           (e.isTrending === true || e.isTrending === "true") &&
//           (e.status === true || e.status === "active"),
//       );

//       // EXPIRED
//       const expiredEventsList = allEvents.filter((e) => {
//         if (!e.eventDate) return false;
//         return new Date(e.eventDate) < new Date();
//       });

//       setEventStats([
//         { title: "Total Events", count: allEvents.length },
//         { title: "Trending Events", count: trendingEventsList.length },
//         { title: "Active Events", count: activeEventsList.length },
//         { title: "Inactive Events", count: inactiveEventsList.length },
//         { title: "Expired Events", count: expiredEventsList.length },
//       ]);

//       // USERS
//       await fetchUsers(1, "all");
//       const totalUsers = UsersStore.getState().totalRecords;

//       await fetchUsers(1, "active");
//       const activeUsers = UsersStore.getState().totalRecords;

//       await fetchUsers(1, "inactive");
//       const inactiveUsers = UsersStore.getState().totalRecords;

//       setUserStats([
//         { title: "Total Users", count: totalUsers },
//         { title: "Active Users", count: activeUsers },
//         { title: "Inactive Users", count: inactiveUsers },
//       ]);
//     } catch (error) {
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <AdminLayout title={"Dashboard"} desc={"Dashboard Overview"}>
//         <Loader />
//       </AdminLayout>
//     );
//   }

//   return (
//     <AdminLayout title={"Dashboard"} desc={""}>
//       <div className="min-h-screen bg-[#0f172a] px-10 py-8 text-white">
//         {/* EVENTS */}
//         <div className="mb-12">
//           <h2 className="text-2xl font-bold mb-6">Events Statistics</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {eventStats.map((item, index) => (
//               <DashboardCard
//                 key={index}
//                 title={item.title}
//                 count={item.count}
//               />
//             ))}
//           </div>
//         </div>

//         {/* USERS */}
//         <div className="mb-12">
//           <h2 className="text-2xl font-bold mb-6">Users Statistics</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {userStats.map((item, index) => (
//               <DashboardCard
//                 key={index}
//                 title={item.title}
//                 count={item.count}
//               />
//             ))}
//           </div>
//         </div>

//         {/* PURCHASES */}
//         <div>
//           <h2 className="text-2xl font-bold mb-6">Purchases Statistics</h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {/* TOTAL */}
//             <DashboardCard
//               title="Total"
//               count={
//                 <>
//                   <div className="text-xl font-bold">
//                     {purchaseStats.totalPurchases} purchases
//                   </div>
//                   <div className="text-sm text-gray-400">
//                     ₹{purchaseStats.totalRevenue.toLocaleString("en-IN")}
//                   </div>
//                 </>
//               }
//             />

//             {/* YEAR */}
//             <DashboardCard
//               title="This Year"
//               count={
//                 <>
//                   <div className="text-xl font-bold">
//                     {purchaseStats.yearPurchases} purchases
//                   </div>
//                   <div className="text-sm text-gray-400">
//                     ₹{purchaseStats.yearRevenue.toLocaleString("en-IN")}
//                   </div>
//                 </>
//               }
//             />

//             {/* MONTH */}
//             <DashboardCard
//               title="This Month"
//               count={
//                 <>
//                   <div className="text-xl font-bold">
//                     {purchaseStats.monthPurchases} purchases
//                   </div>
//                   <div className="text-sm text-gray-400">
//                     ₹{purchaseStats.monthRevenue.toLocaleString("en-IN")}
//                   </div>
//                 </>
//               }
//             />

//             {/* WEEK */}
//             <DashboardCard
//               title="This Week"
//               count={
//                 <>
//                   <div className="text-xl font-bold">
//                     {purchaseStats.weekPurchases} purchases
//                   </div>
//                   <div className="text-sm text-gray-400">
//                     ₹{purchaseStats.weekRevenue.toLocaleString("en-IN")}
//                   </div>
//                 </>
//               }
//             />

//             {/* TODAY (NEW) */}
//             <DashboardCard
//               title="Today"
//               count={
//                 <>
//                   <div className="text-xl font-bold">
//                     {purchaseStats.todayPurchases} purchases
//                   </div>
//                   <div className="text-sm text-gray-400">
//                     ₹{purchaseStats.todayRevenue.toLocaleString("en-IN")}
//                   </div>
//                 </>
//               }
//             />
//           </div>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }




import React, { useEffect, useState, useRef } from "react";
import AdminLayout from "../../../admin-layout";
import Loader from "../../../components/Loading";
import DashboardCard from "./components/DashboardCard";

import { useEventStore } from "../../../store/eventsStore";
import { UsersStore } from "../../../store/userStore";
import { usePurchaseStore } from "../../../store/purchaseStore";

export default function Dashboard() {
  const { listEventsForAdmin } = useEventStore();
  const { fetchUsers } = UsersStore();
  const { getAdminPurchases } = usePurchaseStore();

  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

  // EVENTS STATS
  const [eventStats, setEventStats] = useState([
    { title: "Total Events", count: 0 },
    { title: "Trending Events", count: 0 },
    { title: "Active Events", count: 0 },
    { title: "Inactive Events", count: 0 },
    { title: "Expired Events", count: 0 },
  ]);

  // USERS STATS
  const [userStats, setUserStats] = useState([
    { title: "Total Users", count: 0 },
    { title: "Active Users", count: 0 },
    { title: "Inactive Users", count: 0 },
  ]);

  // PURCHASE STATS
  const [purchaseStats, setPurchaseStats] = useState({
    totalPurchases: 0,
    totalRevenue: 0,

    todayPurchases: 0,
    todayRevenue: 0,

    weekPurchases: 0,
    weekRevenue: 0,

    monthPurchases: 0,
    monthRevenue: 0,

    yearPurchases: 0,
    yearRevenue: 0,
  });

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const purchasesRes = await getAdminPurchases(1, 1000);

      const purchases = purchasesRes?.data || [];
      const now = new Date();

      // WEEK
      const startOfWeek = new Date(now);
      const day = now.getDay();
      const diff = day === 0 ? -6 : 1 - day;

      startOfWeek.setDate(now.getDate() + diff);
      startOfWeek.setHours(0, 0, 0, 0);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      // MONTH
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      endOfMonth.setHours(23, 59, 59, 999);

      // YEAR
      const startOfYear = new Date(now.getFullYear(), 0, 1);
      const endOfYear = new Date(now.getFullYear(), 11, 31);
      endOfYear.setHours(23, 59, 59, 999);

      // TODAY (ADDED)
      const startOfToday = new Date(now);
      startOfToday.setHours(0, 0, 0, 0);

      const endOfToday = new Date(now);
      endOfToday.setHours(23, 59, 59, 999);

      const getRevenue = (list) =>
        list.reduce((sum, p) => sum + (p.eventPrice || 0), 0);

      // FILTERS
      const todayList = purchases.filter((p) => {
        const d = new Date(p.createdAt);
        return d >= startOfToday && d <= endOfToday;
      });

      const weekList = purchases.filter((p) => {
        const d = new Date(p.createdAt);
        return d >= startOfWeek && d <= endOfWeek;
      });

      const monthList = purchases.filter((p) => {
        const d = new Date(p.createdAt);
        return d >= startOfMonth && d <= endOfMonth;
      });

      const yearList = purchases.filter((p) => {
        const d = new Date(p.createdAt);
        return d >= startOfYear && d <= endOfYear;
      });

      // PURCHASE STATS (ONLY ONCE)
      setPurchaseStats({
        totalPurchases: purchases.length,
        totalRevenue: getRevenue(purchases),

        todayPurchases: todayList.length,
        todayRevenue: getRevenue(todayList),

        weekPurchases: weekList.length,
        weekRevenue: getRevenue(weekList),

        monthPurchases: monthList.length,
        monthRevenue: getRevenue(monthList),

        yearPurchases: yearList.length,
        yearRevenue: getRevenue(yearList),
      });

      // EVENTS
      // EVENTS (ONLY ONE API CALL)
      const allEventsRes = await listEventsForAdmin("", 1, 1000);
      const allEvents = allEventsRes?.data || [];

      // ACTIVE
      const activeEventsList = allEvents.filter((e) => {
        if (!(e.status === true || e.status === "active")) return false;
        if (!e.eventDate) return false;
        return new Date(e.eventDate) >= now;
      });

      // INACTIVE
      const inactiveEventsList = allEvents.filter((e) => {
        if (!(e.status === false || e.status === "inactive")) return false;
        if (!e.eventDate) return false;
        return new Date(e.eventDate) >= now;
      });

      // TRENDING
      const trendingEventsList = allEvents.filter(
        (e) =>
          (e.isTrending === true || e.isTrending === "true") &&
          (e.status === true || e.status === "active"),
      );

      // EXPIRED
      const expiredEventsList = allEvents.filter((e) => {
        if (!e.eventDate) return false;
        return new Date(e.eventDate) < new Date();
      });

      setEventStats([
        { title: "Total Events", count: allEvents.length },
        { title: "Trending Events", count: trendingEventsList.length },
        { title: "Active Events", count: activeEventsList.length },
        { title: "Inactive Events", count: inactiveEventsList.length },
        { title: "Expired Events", count: expiredEventsList.length },
      ]);

      // USERS
      await fetchUsers(1, "all");
      const totalUsers = UsersStore.getState().totalRecords;

      await fetchUsers(1, "active");
      const activeUsers = UsersStore.getState().totalRecords;

      await fetchUsers(1, "inactive");
      const inactiveUsers = UsersStore.getState().totalRecords;

      setUserStats([
        { title: "Total Users", count: totalUsers },
        { title: "Active Users", count: activeUsers },
        { title: "Inactive Users", count: inactiveUsers },
      ]);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title={"Dashboard"} desc={"Dashboard Overview"}>
        <Loader />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={"Dashboard"} desc={""}>
      <div className="min-h-screen bg-[#0f172a] px-6 py-8 text-white">
        {/* EVENTS */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Events Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {eventStats.map((item, index) => (
              <DashboardCard
                key={index}
                title={item.title}
                count={item.count}
              />
            ))}
          </div>
        </div>

        {/* USERS */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Users Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {userStats.map((item, index) => (
              <DashboardCard
                key={index}
                title={item.title}
                count={item.count}
              />
            ))}
          </div>
        </div>

        {/* PURCHASES */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Purchases Statistics</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* TOTAL */}
            <DashboardCard
              title="Total"
              count={
                <>
                  <div className="text-xl font-bold">
                    {purchaseStats.totalPurchases} purchases
                  </div>
                  <div className="text-sm text-gray-400">
                    ₹{purchaseStats.totalRevenue.toLocaleString("en-IN")}
                  </div>
                </>
              }
            />

            {/* YEAR */}
            <DashboardCard
              title="This Year"
              count={
                <>
                  <div className="text-xl font-bold">
                    {purchaseStats.yearPurchases} purchases
                  </div> 
                  <div className="text-sm text-gray-400">
                    ₹{purchaseStats.yearRevenue.toLocaleString("en-IN")}
                  </div>
                </>
              }
            />

            {/* MONTH */}
            <DashboardCard
              title="This Month"
              count={
                <>
                  <div className="text-xl font-bold">
                    {purchaseStats.monthPurchases} purchases
                  </div>
                  <div className="text-sm text-gray-400">
                    ₹{purchaseStats.monthRevenue.toLocaleString("en-IN")}
                  </div>
                </>
              }
            />

            {/* WEEK */}
            <DashboardCard
              title="This Week"
              count={
                <>
                  <div className="text-xl font-bold">
                    {purchaseStats.weekPurchases} purchases
                  </div>
                  <div className="text-sm text-gray-400">
                    ₹{purchaseStats.weekRevenue.toLocaleString("en-IN")}
                  </div>
                </>
              }
            />

            {/* TODAY (NEW) */}
            <DashboardCard
              title="Today"
              count={
                <>
                  <div className="text-xl font-bold">
                    {purchaseStats.todayPurchases} purchases
                  </div>
                  <div className="text-sm text-gray-400">
                    ₹{purchaseStats.todayRevenue.toLocaleString("en-IN")}
                  </div>
                </>
              }
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
