import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/login/index";
import Register from "../pages/Register";
import Dashboard from "../pages/dashboard";
import Layout from "../layout";
import UserList from "../pages/dashboard/userlist";
import Events from "../pages/events";
export function AppRoutes() {
  return (
    
      <Routes>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="dashboard/user/list" element={<UserList />} />
        <Route path="dashboard/events" element={<Events />} />
      </Routes>

  );
}

