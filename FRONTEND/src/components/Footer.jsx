import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#020617] border-t border-gray-800 text-gray-400 text-center py-4 text-sm">
      © {new Date().getFullYear()} All Rights Reserved
    </footer>
  );
};

export default Footer;
