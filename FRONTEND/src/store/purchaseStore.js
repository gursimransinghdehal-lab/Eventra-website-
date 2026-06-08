import { create } from "zustand";
import axios from "axios";
import { API_URL } from "../config/config";

export const usePurchaseStore = create((set) => ({
  loading: false,
  error: null,
  purchases: [],

 
  currentPage: 1,
  totalPages: 1,
  totalRecords: 0,

  purchaseEvent: async (payload) => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      const res = await axios.post(`${API_URL}/purchase/events`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      set({ loading: false });
      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || err.message,
      });
      throw err;
    }
  },

  getUserPurchases: async (userId) => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      const res = await axios.get(`${API_URL}/purchase/events/list/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      set({
        loading: false,
        purchases: res.data?.data || [],
      });

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || err.message,
      });

      return [];
    }
  },

  // 🔥 FIXED ADMIN PAGINATION (ONLY ADD PAGE SUPPORT)
  getAdminPurchases: async (page = 1, limit = 10) => {
    try {
      set({ loading: true, error: null });

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${API_URL}/purchase/list?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      set({
        loading: false,
        purchases: res.data?.data || [],

        // ✅ NEW ADDED FIELDS ONLY
        currentPage: res.data?.page || 1,
        totalPages: res.data?.totalPages || 1,
        totalRecords: res.data?.totalRecords || 0,
      });

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || err.message,
      });

      throw err;
    }
  },
}));