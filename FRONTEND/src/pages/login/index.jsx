import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuthStore } from "../../store/authStore";
import { validateLogin } from "../login/validation/validation";

import bg from "../../assets/login.png";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuthStore();

  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

const handleSubmit = async (e) => {
  e.preventDefault();


  const isValid = validateLogin({ formData, setErrors });

  if (!isValid) {
    console.log("❌ VALIDATION FAILED");
    return;
  }

  await login(formData, (type, res) => {
   

    if (type === "success") {
      toast.success("Login successful");

   
      const user = res?.data?.user;



      if (user?.role?.toLowerCase()?.trim() === "admin") {
        navigate("/");
      }

      
      else {
        
        navigate("/");
      }
    } else {

      toast.error(res?.message || "Login failed");
    }
  });
};


  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-zinc-900/60 to-blue-900/40" />

      <div className="relative w-full max-w-xl bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
        <h2 className="text-3xl font-semibold text-white text-center">
          Welcome Back
        </h2>

        <p className="text-sm text-zinc-400 text-center mt-2">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-500 hover:text-blue-400">
            Register
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            error={errors.emailError}
          />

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

          <Button loading={loading}>Login</Button>
        </form>
      </div>
    </div>
  );
}