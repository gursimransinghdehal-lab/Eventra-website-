import React, { useState, useEffect, useRef } from "react";
import PrimaryButton from "../../../../components/PrimaryButton";
import SecondaryButton from "../../../../components/SecondaryButton";
import BackButton from "../../../../components/BackButton";
import Loader from "../../../../components/Loading";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import AdminLayout from "../../../../admin-layout";
import { API_URL } from "../../../../config/config";
import { useEventStore } from "../../../../store/eventsStore";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function EditEvents() {
  const { updateEventById, getEventDetailsById } = useEventStore();
  const navigate = useNavigate();

  const params = useParams();
  const eventId = params.eventId || params.id;

  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    imagePreview: "",
    imageName: "",
    address: "",
    price: "",
    date: null,
    time: null,
    status: "active",
    trending: "",
  });

  const [loading, setLoading] = useState(true);
const fetchedRef = useRef(false);

useEffect(() => {
  if (!eventId) return;

  // 👇 THIS IS THE FIX (prevents double API call)
  if (fetchedRef.current) return;

  const fetchEvent = async () => {
    try {
      fetchedRef.current = true; // 👈 ADD THIS LINE

      const res = await getEventDetailsById(eventId);

      const data = res?.data?.data || res?.data || res;

      let imageUrl = "";

      if (data?.photo) {
        imageUrl = `http://localhost:4000/uploads/images/${data.photo}`;
      }

      const trendingValue =
        data?.isTrending === true || data?.isTrending === "true" ? "yes" : "no";

      let parsedTime = null;

      if (data?.eventTime) {
        const timeStr = data.eventTime
          .toString()
          .replace(/\s?(am|pm)$/i, (m) => m.toUpperCase());

        const testDate = new Date(`2000-01-01 ${timeStr}`);

        if (!isNaN(testDate.getTime())) {
          parsedTime = testDate;
        }
      }

      setForm({
        title: data?.title || "",
        description: data?.description || "",
        image: "",
        imagePreview: imageUrl,
        imageName: data?.photo || "",
        address: data?.address || "",
        price: data?.price || "",
        date:
          data?.eventDate && !isNaN(new Date(data.eventDate))
            ? new Date(data.eventDate)
            : null,
        time: parsedTime,
        status: data?.status || "active",
        trending: trendingValue,
      });
    } catch (err) {
      toast.error("Failed to load event details");
    } finally {
      setLoading(false);
    }
  };

  fetchEvent();
}, [eventId]);

  const handleCancel = () => {
    navigate("/dashboard/events/list");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setForm({
        ...form,
        image: file,
        imagePreview: URL.createObjectURL(file),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!eventId) {
      toast.error("Event ID missing");
      return;
    }

    // VALIDATIONS
    if (!form.title.trim()) {
      toast.error("Event title is required");
      return;
    }

    if (!form.description.trim()) {
      toast.error("Description is required");
      return;
    }

    if (!form.address.trim()) {
      toast.error("Address is required");
      return;
    }

    if (!form.price) {
      toast.error("Price is required");
      return;
    }

    if (!form.date) {
      toast.error("Event date is required");
      return;
    }

    if (!form.time) {
      toast.error("Event time is required");
      return;
    }

    if (!form.image && !form.imagePreview) {
      toast.error("Image is required");
      return;
    }

    if (!form.trending) {
      toast.error("Please select trending option");
      return;
    }

    const payload = {
      title: form.title,
      description: form.description,
      address: form.address,
      price: form.price,
      status: form.status,
      isTrending: form.trending === "yes",

      eventDate: form.date.toISOString().split("T")[0],

      eventTime: form.time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };

    try {
      const res = await updateEventById(eventId, payload, form.image);

      const message =
        res?.message || res?.data?.message || "Event updated successfully";

      toast.success(message);

      setTimeout(() => {
        navigate("/dashboard/events/list");
      }, 800);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };

  if (loading) {
    return (
      <AdminLayout title={""} desc={""}>
        <Loader />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={""} desc={""}>
      {/* CUSTOM HEADER */}
      <div className="dashboard-header px-10 flex items-start justify-between">
        <div>
          <h1 className="text-xl md:text-3xl font-semibold">Edit Event</h1>
        </div>

        <BackButton />
      </div>

      <div className="bg-[#0f172a] min-h-screen text-white px-4 md:px-8 py-10">
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 space-y-7 shadow-xl"
          >
            <div className="border-b border-zinc-800 pb-5">
              <h2 className="text-xl font-semibold text-white">Edit Event</h2>

              <p className="text-sm text-zinc-400 mt-1">
                Update your event details carefully
              </p>
            </div>

            {/* Title */}
            <div>
              <label className="text-sm text-zinc-400 block mb-2">
                Event Title
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#020617] border border-zinc-800 rounded-xl"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-sm text-zinc-400 block mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                required
                className="w-full px-4 py-3 bg-[#020617] border border-zinc-800 rounded-xl"
              />
            </div>

            {/* Image */}
            <div>
              <label className="text-sm text-zinc-400 block mb-2">Image</label>

              <div className="flex items-center gap-3">
                <label className="px-4 py-2 bg-zinc-800 rounded-lg cursor-pointer text-sm">
                  Choose File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                <span className="text-sm text-zinc-400">
                  {form.image
                    ? form.image.name
                    : form.imageName
                      ? form.imageName
                      : "No file chosen"}
                </span>
              </div>

              {form.imagePreview && (
                <img
                  src={form.imagePreview}
                  alt="Preview"
                  className="mt-4 w-40 h-28 object-cover rounded-lg border border-zinc-700"
                />
              )}
            </div>

            {/* Address */}
            <div>
              <label className="text-sm text-zinc-400 block mb-2">
                Address
              </label>

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#020617] border border-zinc-800 rounded-xl"
              />
            </div>

            {/* Price / Date / Time */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-sm text-zinc-400 block mb-2">
                  Price
                </label>

                <input
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#020617] border border-zinc-800 rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 block mb-2">
                  Event Date
                </label>

                <DatePicker
                  selected={form.date}
                  onChange={(date) => setForm({ ...form, date })}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Select event date"
                  className="w-full px-4 py-3 bg-[#020617] border border-zinc-800 rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 block mb-2">
                  Event Time
                </label>

                <DatePicker
                  selected={form.time}
                  onChange={(time) => setForm({ ...form, time })}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  dateFormat="hh:mm aa"
                  placeholderText="Select event time"
                  className="w-full px-4 py-3 bg-[#020617] border border-zinc-800 rounded-xl"
                />
              </div>
            </div>

            {/* Status + Trending */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-6 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">
                    Event Status
                  </h3>
                </div>

                <div className="flex bg-zinc-900 border  border-zinc-700 rounded-full p-1 w-fit">
                  {["active", "inactive"].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setForm({ ...form, status: item })}
                      className={`px-5 py-2 rounded-full cursor-pointer text-sm capitalize font-medium ${
                        form.status === item
                          ? item === "active"
                            ? "bg-green-600 text-white"
                            : "bg-red-600 text-white"
                          : "text-zinc-400"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">
                    Trending Event
                  </h3>
                </div>

                <div className="flex bg-zinc-900 border border-zinc-700 rounded-full p-1 w-fit">
                  {["yes", "no"].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setForm({ ...form, trending: item })}
                      className={`px-5 py-2 rounded-full cursor-pointer text-sm font-medium ${
                        form.trending === item
                          ? item === "yes"
                            ? "bg-yellow-500 text-black"
                            : "bg-zinc-700 text-white"
                          : "text-zinc-400"
                      }`}
                    >
                      {item === "yes" ? "Yes" : "No"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-6 border-t border-zinc-800">
              <SecondaryButton onClick={handleCancel} />
              <PrimaryButton />
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}