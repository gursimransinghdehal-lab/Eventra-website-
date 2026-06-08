import { create } from "zustand";
import api from "../api/api";
import axios from "axios";
import { API_URL } from "../config/config";

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,

  // LOGIN
  login: async (payload, callBack) => {
    try {
      set({ loading: true, error: null });

      const response = await axios.post(
        `${API_URL}/user/login`,
        {
          email: payload?.email,
          password: payload?.password,
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      );

      const data = response?.data;

      const isSuccess = data?.status === true;

      if (!isSuccess) {
        set({
          loading: false,
          error: data?.message || "Login failed",
        });

        callBack?.("failed", data);
        return;
      }

      const userData = data?.data;
      const token = data?.data?.token;

      // BLOCK INACTIVE USERS
      if (userData?.status?.toLowerCase()?.trim() !== "active") {
        set({
          loading: false,
          error: "Your account is inactive",
        });

        callBack?.("failed", {
          message: "Your account is inactive. Please contact admin.",
        });

        return;
      }

      if (token) localStorage.setItem("token", token);

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("userId", userData?._id || userData?.id);

      set({
        user: userData,
        token,
        loading: false,
        error: null,
      });

      callBack?.("success", {
        data: {
          user: userData,
          token,
        },
      });
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Login failed",
      });

      callBack?.("failed", err?.response?.data);
    }
  },

  // REGISTER
  register: async (payload, callBack) => {
    try {
      set({ loading: true, error: null });

      const res = await api.post("/user/register", {
        firstName: payload?.firstName,
        lastName: payload?.lastName,
        email: payload?.email,
        password: payload?.password,
        phoneNumber: payload?.phoneNumber,
        role: "user",
        status: "active",
      });

      const data = res?.data;

      const isSuccess = data?.status === true;

      if (!isSuccess) {
        set({
          loading: false,
          error: data?.message || "Register failed",
        });

        callBack?.("failed", data);
        return;
      }

      const userData = data?.data;
      const token = data?.data?.token;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (userData) {
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("userId", userData?._id || userData?.id);
      }

      set({
        user: userData,
        token,
        loading: false,
        error: null,
      });

      callBack?.("success", {
        data: {
          user: userData,
          token,
        },
      });
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.message || "Register failed",
      });

      callBack?.("failed", err?.response?.data);
    }
  },

  // LOGOUT
  logout: () => {
    localStorage.clear(); // clears token, user, userId

    set({
      user: null,
      token: null,
      error: null,
      loading: false,
    });
  },
}));
