import { create } from "zustand";
import axios from "axios";
import { API_URL } from "../config/config";

export const useEventStore = create((set) => ({
  loading: false,
  error: null,

  createEvent: async (form, photo, navigate) => {
    try {
      set({ loading: true, error: null });

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (photo) {
        formData.append("photo", photo);
      }

      const token = localStorage.getItem("token");

      const res = await axios.post(`${API_URL}/event/create`, formData, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
          "Content-Type": "multipart/form-data",
        },
      });

      set({ loading: false });

      if (navigate) navigate("/dashboard/events/list");

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Something went wrong",
      });
      throw err;
    }
  },

  listEventsForAdmin: async (filter = "", page = 1, limit = 10, extra = {}) => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      const res = await axios.get(`${API_URL}/event/list`, {
        params: {
          filter,
          page,
          limit,

          search: extra?.search || "",
          subFilter: extra?.subFilter || "all",
          fromDate: extra?.fromDate || "",
          toDate: extra?.toDate || "",
        },
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      set({ loading: false });

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Something went wrong",
      });
      throw err;
    }
  },
  getEventDetailsById: async (eventId) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API_URL}/event/${eventId}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      return res.data.event;
    } catch (err) {
      return null;
    }
  },

  updateEventById: async (eventId, form, photo) => {
    try {
      set({ loading: true, error: null });

      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("address", form.address);
      formData.append("price", form.price);
      formData.append("status", form.status);
      formData.append("eventDate", form.eventDate);
      formData.append("eventTime", form.eventTime);
      formData.append("isTrending", form.isTrending);

      if (photo) {
        formData.append("photo", photo);
      }

      const token = localStorage.getItem("token");

      const res = await axios.patch(
        `${API_URL}/event/edit/${eventId}`,
        formData,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "multipart/form-data",
          },
        },
      );

      set({ loading: false });

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Something went wrong",
      });

      throw err;
    }
  },

  deleteEventById: async (eventId) => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      const res = await axios.delete(`${API_URL}/event/delete`, {
        data: { eventId },
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      set({ loading: false });

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Something went wrong",
      });

      throw err;
    }
  },

  fetchTrendingEvents: async () => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      const res = await axios.get(`${API_URL}/event/list`, {
        params: { isTrending: true },
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      set({ loading: false });

      const events = Array.isArray(res.data?.data) ? res.data.data : [];

      return events;
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Something went wrong",
      });

      return [];
    }
  },

   
  fetchAllTrendingEvents: async () => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      let allEvents = [];
      let page = 1;
      let totalPages = 1;

      do {
        const res = await axios.get(`${API_URL}/event/list`, {
          params: {
            isTrending: true,
            page,
            limit: 100,
          },
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        });

        const events = Array.isArray(res.data?.data) ? res.data.data : [];

        allEvents = [...allEvents, ...events];

        totalPages = res.data?.totalPages || 1;

        page++;
      } while (page <= totalPages);

      set({ loading: false });

      return allEvents;
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Something went wrong",
      });

      return [];
    }
  },
}));



