import React from "react";
import { FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function EventCardforuser({
  id,
  image,
  eventDate,
  eventTime,
  title,
  address,
  price,
}) {
  const navigate = useNavigate();

  return (
    <div className="relative group rounded-xl overflow-hidden bg-[#0b1020] shadow-md hover:shadow-xl transition duration-300">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-52 object-cover 
                     group-hover:scale-105 transition duration-500"
        />

        <div
          className="absolute inset-0 bg-black/40 
                        group-hover:bg-black/60 
                        transition duration-300"
        />

        <div
          className="absolute top-3 right-3
                     opacity-0 translate-y-2
                     group-hover:opacity-100 group-hover:translate-y-0
                     transition-all duration-300"
        >
          <button
            onClick={() => navigate(`/events/details/${id}`)}
            className="p-2 cursor-pointer rounded-full 
                       bg-black/40 hover:bg-black/70 
                       text-white backdrop-blur-md transition"
          >
            <FiEye size={16} />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-md 
                          bg-black/30 backdrop-blur-md 
                          border border-white/10 
                          text-xs text-white/80
                          group-hover:bg-black/40 transition"
          >
            <span className="font-medium">{eventDate}</span>
            <span className="text-white/30">•</span>
            <span className="font-medium text-white">{eventTime}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-white text-lg font-semibold">{title}</h2>
        <p className="text-zinc-400 text-sm mt-1">{address}</p>
        <p className="text-white mt-2 font-medium">{price}</p>
      </div>
    </div>
  );
}
