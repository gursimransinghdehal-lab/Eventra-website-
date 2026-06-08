import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-white">
      {/* NAVBAR */}
      <Navbar />
      {/* PAGE CONTENT */}
      <main className="flex-1 px-4 md:px-6 py-6">{children}</main>
      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Layout;
