import React from "react";
import { FiEye, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useEventStore } from "../store/eventsStore";

export default function EventCard({
  id,
  detailURL,
  editURL,
  image,
  eventDate,
  eventTime,
  title,
  address,
  price,
  isAction,
  status,
  isTrending,
}) {
  const { deleteEventById } = useEventStore();

  // DELETE MODAL STATE
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);

  // FIX TRENDING VALUE
  const trending =
    isTrending === true ||
    isTrending === "true" ||
    isTrending === 1 ||
    isTrending === "1";

  const handleDelete = async () => {
    try {
      await deleteEventById(id);

      setShowDeleteModal(false);

      // refresh to reflect deletion
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="relative group rounded-3xl overflow-hidden bg-[#111827]/70 backdrop-blur-xl border border-white/10 hover:border-indigo-400/30 shadow-xl hover:shadow-indigo-500/10 transition-all duration-500">
        {/* IMAGE WRAPPER */}
        <div className="relative overflow-hidden">
          {/* IMAGE */}
          <Link to={detailURL}>
            <img
              src={image || "https://via.placeholder.com/600x400?text=No+Image"}
              alt={title}
              className="w-full h-56 object-cover group-hover:scale-105 transition duration-700"
            />

            {/* LIGHT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-[#0f172a]/10 to-transparent" />
          </Link>

          {/* STATUS BADGES */}
          <div className="absolute top-4 left-4 flex flex-col items-start gap-2 z-20">
            {/* TRENDING */}
            {trending && (
              <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-orange-300/40 text-orange-200 text-sm font-semibold shadow-lg">
                🔥 Trending
              </div>
            )}

            {/* ACTIVE */}
            {/* {status?.toLowerCase() === "active" && (
              <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-emerald-300/40 text-emerald-200 text-sm font-semibold shadow-lg">
                ● Active
              </div>
            )} */}

            {/* INACTIVE */}
            {/* {status?.toLowerCase() === "inactive" && (
              <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-red-300/40 text-red-200 text-sm font-semibold shadow-lg">
                ● Inactive
              </div>
            )} */}
          </div>

          {/* ACTION BUTTONS */}
          {isAction && (
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
              {/* VIEW */}
              <Link
                to={detailURL}
                className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-indigo-500/80 text-white backdrop-blur-xl border border-white/10 transition-all duration-300"
              >
                <FiEye size={17} />
              </Link>

              {/* EDIT */}
              <Link
                to={editURL}
                className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-emerald-500/80 text-white backdrop-blur-xl border border-white/10 transition-all duration-300"
              >
                <FiEdit2 size={17} />
              </Link>

              {/* DELETE */}
              <button
                onClick={() => setShowDeleteModal(true)}
                className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-red-500/80 text-white backdrop-blur-xl border border-white/10 transition-all duration-300 cursor-pointer"
              >
                <FiTrash2 size={17} />
              </button>
            </div>
          )}

          {/* DATE/TIME */}
          <div className="absolute bottom-4 left-4 z-20">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 text-sm text-white shadow-lg">
              <span className="font-medium">{eventDate}</span>

              <span className="text-white/40">•</span>

              <span className="font-semibold">{eventTime}</span>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-5">
          <h2 className="text-white text-xl font-semibold tracking-tight line-clamp-1">
            {title}
          </h2>

          <p className="text-zinc-400 text-sm mt-2 line-clamp-1">{address}</p>

          <div className="mt-5 flex items-center justify-between">
            <p className="text-white text-lg font-bold tracking-wide">
              ₹{price}
            </p>

            <div className="flex items-center gap-2">
              {status?.toLowerCase() === "active" && (
                <>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-300 text-xs font-medium">
                    Active
                  </span>
                </>
              )}

              {status?.toLowerCase() === "inactive" && (
                <>
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="text-red-300 text-xs font-medium">
                    Inactive
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DELETE CONFIRMATION */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-3xl bg-[#111827]/90 backdrop-blur-2xl border border-white/10 shadow-2xl p-6 relative">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowDeleteModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition"
            >
              <FiX size={20} />
            </button>

            {/* ICON */}
            <div className="w-16 h-16 rounded-2xl bg-red-500/15 flex items-center justify-center mx-auto mb-5 border border-red-400/20">
              <FiTrash2 className="text-red-400" size={28} />
            </div>

            {/* TITLE */}
            <h2 className="text-white text-2xl font-semibold text-center">
              Delete Event
            </h2>

            {/* TEXT */}
            <p className="text-zinc-400 text-sm text-center mt-3 leading-relaxed">
              Are you sure you want to delete this event?
              <br />
              This action cannot be undone.
            </p>

            {/* ACTIONS */}
            <div className="flex items-center justify-center gap-3 mt-7">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-5 py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
