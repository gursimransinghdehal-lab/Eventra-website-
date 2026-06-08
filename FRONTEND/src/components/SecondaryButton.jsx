import React from "react";

const SecondaryButton = ({ onClick, children = "Cancel" }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer px-5 py-2 rounded-xl border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
    >
      {children}
    </button>
  );
};

export default SecondaryButton;
