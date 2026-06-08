import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminLayout from "../../../../admin-layout";
import Loader from "../../../../components/Loading";
import FormInput from "../../../../components/FormInput";
import PrimaryButton from "../../../../components/PrimaryButton";
import SecondaryButton from "../../../../components/SecondaryButton";
import BackButton from "../../../../components/BackButton";
import { UsersStore } from "../../../../store/userStore";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { getUserById, updateUser, editUserStatus } = UsersStore();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    status: "active",
  });

  const [loading, setLoading] = useState(true);
const fetchedRef = useRef(false);
  
useEffect(() => {
  if (fetchedRef.current) return;

  const loadUser = async () => {
    fetchedRef.current = true;

    const user = await getUserById(id);

    if (user) {
      setForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        status: user.status || "active",
      });
    }

    setLoading(false);
  };

  loadUser();
}, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phoneNumber: form.phoneNumber,
    };

    updateUser(id, payload, async (status, err) => {
      if (status === "success") {
        await editUserStatus(id, form.status, (st) => {
          if (st === "success") {
            navigate("/dashboard/users/list");
          } else {
            alert("Status update failed");
          }
        });
      } else {
        // duplicate email message
        if (err?.response?.data?.message === "Email already exists") {
          alert("Email already exists");
        } else {
          alert("User update failed");
        }
      }
    });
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
      {/* HEADER WITH BACK BUTTON */}
      <div className="dashboard-header px-10 flex items-start justify-between">
        <div>
          <h1 className="text-xl md:text-3xl font-semibold">Edit User</h1>

        
        </div>

        <BackButton />
      </div>

      <div className="min-h-screen bg-gradient-to-br from-[#0b1220] via-[#0f172a] to-[#0b1220] text-white px-4 md:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="mt-6 bg-zinc-900/70 backdrop-blur-md border border-zinc-800 rounded-2xl p-8 space-y-7 shadow-xl"
          >
            {/* NAME */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput
                label="First Name"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
              />

              <FormInput
                label="Last Name"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>

            {/* EMAIL */}
            <FormInput
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              readOnly
              disabled
            />

            {/* PHONE */}
            <FormInput
              label="Phone Number"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={(e) => {
                const value = e.target.value;

                // only numbers and max 10 digits
                if (/^\d{0,10}$/.test(value)) {
                  setForm((prev) => ({
                    ...prev,
                    phoneNumber: value,
                  }));
                }
              }}
            />

            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Status</label>

              <div className="flex p-1 rounded-xl bg-zinc-800 w-fit border border-zinc-700">
                {["active", "inactive"].map((item) => {
                  const isActive = form.status === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, status: item }))
                      }
                      className={`px-6 py-2 text-sm font-medium  cursor-pointer rounded-lg transition-all duration-200 ${
                        isActive
                          ? item === "active"
                            ? "bg-emerald-500 text-white shadow-md scale-105"
                            : "bg-red-500 text-white shadow-md scale-105"
                          : item === "active"
                            ? "text-emerald-400 hover:text-white hover:bg-zinc-700"
                            : "text-red-400 hover:text-white hover:bg-zinc-700"
                      }`}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3 pt-2">
              <SecondaryButton
                onClick={() => navigate("/dashboard/users/list")}
              />
              <PrimaryButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
