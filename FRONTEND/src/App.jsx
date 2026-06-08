import { Routes, Route } from "react-router-dom";
import { Suspense, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/home";
import Dashboard from "./pages/admin/dashboard";

import UsersList from "./pages/admin/users/list";
import EditUser from "./pages/admin/users/edit";
import UsersDetails from "./pages/admin/users/details";

import EventList from "./pages/admin/events/list";
import EditEvents from "./pages/admin/events/edit";
import EventDetails from "./pages/admin/events/details";
import CreateEvent from "./pages/admin/events/create";

import Events from "./pages/events";
import Purchases from "./pages/home/purchases";
import PurchasedEvents from "./pages/admin/purchase";

import PrivateRoute from "./routes/privateroutes";
import AdminRoute from "../src/routes/adminroutes";

import PublicRoute from "../src/routes/publicroutes";
import CreateUser from "./pages/admin/users/create";


function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
      <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl px-8 py-6 flex flex-col items-center gap-3 shadow-lg">
        <div className="w-10 h-10 border-4 border-zinc-600 border-t-white rounded-full animate-spin"></div>
        <p className="text-zinc-300 text-sm tracking-wide">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
}

function App() {
  const [appLoading, setAppLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      setTimeout(() => {
        setAppLoading(false);
      }, 500);
    };

    init();
  }, []);

  if (appLoading) return <Loader />;

  return (
    <>
      <ToastContainer autoClose={2000} />

      <Suspense fallback={<Loader />}>
        <Routes>
          {/* AUTH */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />

          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          <Route
            path="/home"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          <Route
            path="/purchases"
            element={
              <PrivateRoute>
                <Purchases />
              </PrivateRoute>
            }
          />

          <Route
            path="/events/details/:id"
            element={
              <PrivateRoute>
                <Events />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/users/list"
            element={
              <AdminRoute>
                <UsersList />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/users/edit/:id"
            element={
              <AdminRoute>
                <EditUser />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/users/details/:id"
            element={
              <AdminRoute>
                <UsersDetails />
              </AdminRoute>
            }
          />
          <Route
            path="/dashboard/users/create"
            element={
              <AdminRoute>
                <CreateUser/>
              </AdminRoute>
            }
          />
          <Route
            path="/dashboard/events/create"
            element={
              <AdminRoute>
                <CreateEvent />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/events/list"
            element={
              <AdminRoute>
                <EventList />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/events/details/:id"
            element={
              <AdminRoute>
                <EventDetails />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/events/edit/:id"
            element={
              <AdminRoute>
                <EditEvents />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard/events/purchased"
            element={
              <AdminRoute>
                <PurchasedEvents />
              </AdminRoute>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;