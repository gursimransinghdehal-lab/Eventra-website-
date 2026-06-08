import React, { useState } from "react";
import AdminLayout from "../../../../admin-layout";
import Loader from "../../../../components/Loading";
import { useNavigate } from "react-router-dom";
import { useEventStore } from "../../../../store/eventsStore";
import { toast } from "react-toastify";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CreateEvent() {
  const navigate = useNavigate();

  const createEvent = useEventStore((state) => state.createEvent);
  const loading = useEventStore((state) => state.loading);

  const [form, setForm] = useState({
    title: "",
    description: "",
    isTrending: "false",
    status: "active",
    address: "",
    price: "",
    eventDate: new Date(),
    eventTime: "",
  });

  const [photo, setPhoto] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createEvent(form, photo, navigate);

      toast.success("Event created successfully");
    } catch (err) {
      console.log(err);

      toast.error(err?.message || "Something went wrong");
    }
  };

  return (
    <AdminLayout title="Create Event" desc="">
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen bg-[#0f172a] text-white px-4 md:px-6 py-8">
          <div className="max-w-3xl mx-auto bg-[#020617] border border-zinc-800 rounded-xl p-6 shadow-lg">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">
                Create Events
              </h2>

              <button
                onClick={() => navigate("/dashboard/events/list")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-gray-200 transition"
              >
                ← Back
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* TITLE */}
              <div>
                <label className="text-sm text-gray-300">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 bg-[#0f172a] border border-zinc-700 rounded-lg outline-none"
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="text-sm text-gray-300">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 bg-[#0f172a] border border-zinc-700 rounded-lg outline-none"
                  rows="3"
                />
              </div>

              {/* PHOTO */}
              <div>
                <label className="text-sm text-gray-300">Photo *</label>

                <div className="mt-1 flex items-center gap-4">
                  <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition">
                    Choose File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPhoto(e.target.files[0])}
                      className="hidden"
                      required
                    />
                  </label>

                  <span className="text-sm text-gray-400">
                    {photo ? photo.name : "No file selected"}
                  </span>
                </div>
              </div>

              {/* ADDRESS + PRICE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-300">Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className="w-full mt-1 px-4 py-2 bg-[#0f172a] border border-zinc-700 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-300">Price *</label>
                  <input
                    type="text"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full mt-1 px-4 py-2 bg-[#0f172a] border border-zinc-700 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* DATE + TIME */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-300">Event Date *</label>
                  <DatePicker
                    selected={form.eventDate}
                    onChange={(date) => setForm({ ...form, eventDate: date })}
                    dateFormat="dd/MM/yyyy"
                    className="w-full mt-1 px-4 py-2 bg-[#0f172a] border border-zinc-700 rounded-lg text-white"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-300">Event Time *</label>

                  <DatePicker
                    selected={
                      form.eventTime
                        ? new Date(`2000-01-01 ${form.eventTime}`)
                        : null
                    }
                    onChange={(time) =>
                      setForm({
                        ...form,
                        eventTime: time.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        }),
                      })
                    }
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={15}
                    dateFormat="hh:mm aa"
                    placeholderText="Select event time"
                    className="w-full mt-1 px-4 py-2 bg-[#0f172a] border border-zinc-700 rounded-lg text-white"
                    required
                  />
                </div>
              </div>

              {/* STATUS + TRENDING */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm  text-gray-300">Status *</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full mt-1 px-4 py-2 cursor-pointer bg-[#0f172a] border border-zinc-700 rounded-lg"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm  text-gray-300">Trending</label>
                  <select
                    name="isTrending"
                    value={form.isTrending}
                    onChange={handleChange}
                    className="w-full mt-1 px-4  cursor-pointer py-2 bg-[#0f172a] border border-zinc-700 rounded-lg"
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 cursor-pointer hover:from-indigo-600 hover:to-purple-700 rounded-lg font-semibold transition"
              >
                {loading ? "Creating..." : "Create Event"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}













