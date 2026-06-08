import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { validateRegister } from "./validation/registerValidation";
import { useAuthStore } from "../../store/authStore";
import { toast } from "react-toastify";

import bg from "../../assets/login.png";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuthStore();

  const [errors, setErrors] = useState({});
  const [formLoading, setFormLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validateRegister({ formData, setErrors });

    if (!isValid) {
      console.log("❌ VALIDATION FAILED");
      return;
    }

    setFormLoading(true);

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
      phoneNumber: formData.phoneNumber,
    };

    await register(payload, (type, res) => {
      if (type === "success") {
        toast.success("Registered successfully");

        const user = res?.data?.user;

        console.log("👤 REGISTERED USER:", user);
        console.log("🎭 USER ROLE:", user?.role);

        if (user?.role?.toLowerCase()?.trim() === "admin") {
          navigate("/dashboard");
        } else {
          navigate("/");
        }
      }

      if (type === "failed") {
        toast.error(res?.message || "Registration failed");
      }
    });

    setFormLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-zinc-900/60 to-blue-900/40" />

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-2xl bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
        <h2 className="text-3xl font-semibold text-white text-center">
          Create Account
        </h2>

        <p className="text-sm text-zinc-400 text-center mt-2">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:text-blue-400">
            Login
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              error={errors.firstNameError}
            />

            <Input
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              error={errors.lastNameError}
            />
          </div>

          <Input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            error={errors.emailError}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              error={errors.passwordError}
            />

            <Input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  confirmPassword: e.target.value,
                })
              }
              error={errors.confirmPasswordError}
            />
          </div>

          <Input
            name="phoneNumber"
            placeholder="Phone Number"
            type="text"
            value={formData.phoneNumber}
            onChange={(e) => {
              const onlyNums = e.target.value.replace(/[^0-9]/g, "");

              setFormData({
                ...formData,
                phoneNumber: onlyNums,
              });
            }}
            error={errors.phoneNumberError}
          />

          <Button loading={formLoading}>Register</Button>
        </form>
      </div>
    </div>
  );
}
