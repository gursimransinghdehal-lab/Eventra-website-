import React from "react";

export default function Loader() {
  return (
    <div className="w-full flex items-center justify-center py-24">
      <div className="w-12 h-12 border-4 border-gray-700 border-t-indigo-500 rounded-full animate-spin"></div>
    </div>
  );
}
