// import { create } from "zustand";
// import axios from "axios";
// import { API_URL } from "../config/config";

// export const UsersStore = create((set) => ({
//   Userslist: [],
//   loading: false,
//   totalPages: 1,
//   totalRecords: 0,

//   // FETCH USERS
//   fetchUsers: async (page = 1, status = "active", search = "") => {
//     try {
//       set({ loading: true });

//       const token = localStorage.getItem("token");

//       const res = await axios.get(
//         `${API_URL}/user/list?page=${page}&limit=10&status=${status}&search=${search}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       set({
//         Userslist: res.data?.data || [],
//         totalPages: res.data?.totalPages || 1,
//         totalRecords: res.data?.totalRecords || 0,
//         loading: false,
//       });
//     } catch (err) {
//       set({
//         Userslist: [],
//         loading: false,
//       });
//     }
//   },

//   // GET USER
//   getUserById: async (id) => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.get(`${API_URL}/user/${id}`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       return res.data?.user;
//     } catch (err) {
//       return null;
//     }
//   },

//   // UPDATE USER
//   updateUser: async (id, payload, callback) => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.patch(`${API_URL}/user/edit/${id}`, payload, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (callback) callback("success", res.data);
//     } catch (err) {
//       if (callback) callback("failed", err);
//     }
//   },

//   // STATUS UPDATE
//   editUserStatus: async (id, status, callback) => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.patch(
//         `${API_URL}/user/status/${id}`,
//         { status },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       if (callback) callback("success", res.data);
//     } catch (err) {
//       if (callback) callback("failed", err);
//     }
//   },

//   // DELETE USER
//   deleteUser: async (id, callback) => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.delete(`${API_URL}/user/delete`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         data: {
//           userId: id,
//         },
//       });

//       if (callback) callback("success", res.data);
//     } catch (err) {
//       if (callback) callback("failed", err);
//     }
//   },
// }));


import { create } from "zustand";
import axios from "axios";
import { API_URL } from "../config/config";

export const UsersStore = create((set) => ({
  Userslist: [],
  loading: false,
  totalPages: 1,
  totalRecords: 0,

  // FETCH USERS
  fetchUsers: async (page = 1, status = "active", search = "") => {
    try {
      set({ loading: true });

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${API_URL}/user/list?page=${page}&limit=10&status=${status}&search=${search}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      set({
        Userslist: res.data?.data || [],
        totalPages: res.data?.totalPages || 1,
        totalRecords: res.data?.totalRecords || 0,
        loading: false,
      });
    } catch (err) {
      set({
        Userslist: [],
        loading: false,
      });
    }
  },

  // CREATE USER
  createUser: async (payload, callback) => {
    try {
     

      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${API_URL}/user/register`, 
        {
          firstName: payload?.firstName,
          lastName: payload?.lastName,
          email: payload?.email,
          password: payload?.password,
          phoneNumber: payload?.phoneNumber,
          role: "user",
          status: "active",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

    

      if (callback) callback("success", res.data);
    } catch (err) {
      console.log("❌ ERROR:", err);
      console.log("❌ RESPONSE:", err?.response?.data);

      if (callback) {
        callback("failed", err?.response?.data || err);
      }
    }
  },

  // GET USER
  getUserById: async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API_URL}/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data?.user;
    } catch (err) {
      return null;
    }
  },

  // UPDATE USER
  updateUser: async (id, payload, callback) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.patch(`${API_URL}/user/edit/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (callback) callback("success", res.data);
    } catch (err) {
      if (callback) callback("failed", err);
    }
  },

  // STATUS UPDATE
  editUserStatus: async (id, status, callback) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.patch(
        `${API_URL}/user/status/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (callback) callback("success", res.data);
    } catch (err) {
      if (callback) callback("failed", err);
    }
  },

  // DELETE USER
  deleteUser: async (id, callback) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.delete(`${API_URL}/user/delete`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: {
          userId: id,
        },
      });

      if (callback) callback("success", res.data);
    } catch (err) {
      if (callback) callback("failed", err);
    }
  },
}));
