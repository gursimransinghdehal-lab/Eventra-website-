import React from "react";
import { useNavigate } from "react-router-dom";

export default function BackButton({ label = "← Back", className = "" }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className={`px-5 py-2.5 rounded-lg bg-[#1e293b] border border-gray-700 text-gray-200 hover:bg-[#273449] cursor-pointer ${className}`}
    >
      {label}
    </button>
  );
}
