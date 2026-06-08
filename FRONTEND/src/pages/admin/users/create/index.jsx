// import { useState } from "react";
// import { Link } from "react-router-dom";
// import AdminLayout from "../../../../admin-layout";
// import BackButton from "../../../../components/BackButton";


// export default function CreateUser() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     phoneNumber: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // PHONE NUMBER ONLY 10 DIGITS
//     if (name === "phoneNumber") {
//       if (!/^\d*$/.test(value)) return;
//       if (value.length > 10) return;
//     }

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const validate = () => {
//     let newErrors = {};

//     if (!formData.firstName.trim()) {
//       newErrors.firstName = "First name is required";
//     }

//     if (!formData.lastName.trim()) {
//       newErrors.lastName = "Last name is required";
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (
//       !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
//     ) {
//       newErrors.email = "Invalid email address";
//     }

//     if (!formData.phoneNumber) {
//       newErrors.phoneNumber = "Phone number is required";
//     } else if (formData.phoneNumber.length !== 10) {
//       newErrors.phoneNumber = "Phone number must be 10 digits";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     if (!formData.confirmPassword) {
//       newErrors.confirmPassword = "Confirm your password";
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     console.log(formData);

//     // API CALL HERE
//   };

//   return (
//     <AdminLayout
//       title={"Create User"}
//       desc={"Add a new user"}
//       headerRight={<BackButton />}
//     >
//       <div className="px-4 md:px-6 py-8">
//         <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl">
//           <form onSubmit={handleSubmit}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* FIRST NAME */}
//               <div>
//                 <label className="text-sm text-zinc-300 mb-2 block">
//                   First Name
//                 </label>

//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   placeholder="Enter first name"
//                   className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
//                 />

//                 {errors.firstName && (
//                   <p className="text-red-400 text-sm mt-2">
//                     {errors.firstName}
//                   </p>
//                 )}
//               </div>

//               {/* LAST NAME */}
//               <div>
//                 <label className="text-sm text-zinc-300 mb-2 block">
//                   Last Name
//                 </label>

//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   placeholder="Enter last name"
//                   className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
//                 />

//                 {errors.lastName && (
//                   <p className="text-red-400 text-sm mt-2">{errors.lastName}</p>
//                 )}
//               </div>

//               {/* EMAIL */}
//               <div>
//                 <label className="text-sm text-zinc-300 mb-2 block">
//                   Email
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter email"
//                   className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
//                 />

//                 {errors.email && (
//                   <p className="text-red-400 text-sm mt-2">{errors.email}</p>
//                 )}
//               </div>

//               {/* PHONE NUMBER */}
//               <div>
//                 <label className="text-sm text-zinc-300 mb-2 block">
//                   Phone Number
//                 </label>

//                 <input
//                   type="text"
//                   name="phoneNumber"
//                   value={formData.phoneNumber}
//                   onChange={handleChange}
//                   placeholder="Enter phone number"
//                   className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
//                 />

//                 {errors.phoneNumber && (
//                   <p className="text-red-400 text-sm mt-2">
//                     {errors.phoneNumber}
//                   </p>
//                 )}
//               </div>

//               {/* PASSWORD */}
//               <div>
//                 <label className="text-sm text-zinc-300 mb-2 block">
//                   Password
//                 </label>

//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   placeholder="Enter password"
//                   className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
//                 />

//                 {errors.password && (
//                   <p className="text-red-400 text-sm mt-2">{errors.password}</p>
//                 )}
//               </div>

//               {/* CONFIRM PASSWORD */}
//               <div>
//                 <label className="text-sm text-zinc-300 mb-2 block">
//                   Confirm Password
//                 </label>

//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   placeholder="Confirm password"
//                   className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
//                 />

//                 {errors.confirmPassword && (
//                   <p className="text-red-400 text-sm mt-2">
//                     {errors.confirmPassword}
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* BUTTONS */}
//             <div className="flex justify-end gap-3 mt-8">
//               <Link
//                 to="/dashboard/users/list"
//                 className="px-5 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white transition-all"
//               >
//                 Cancel
//               </Link>

//               <button
//                 type="submit"
//                 className="
//                   px-6 py-3 rounded-xl
//                   bg-gradient-to-r from-blue-600 to-indigo-600
//                   hover:from-blue-500 hover:to-indigo-500
//                   text-white font-semibold
//                   shadow-lg shadow-blue-900/30
//                   transition-all duration-200
//                   hover:scale-[1.02]
//                   active:scale-[0.98]
//                   cursor-pointer
//                 "
//               >
//                 Create User
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminLayout from "../../../../admin-layout";
import BackButton from "../../../../components/BackButton";
import { UsersStore } from "../../../../store/userStore";
import { toast } from "react-toastify";

export default function CreateUser() {
  const navigate = useNavigate();
  const { createUser } = UsersStore();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    // PHONE NUMBER ONLY 10 DIGITS
    if (name === "phoneNumber") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    

    if (!validate()) {
    
      return;
    }


    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
      phoneNumber: formData.phoneNumber,
    };

    
    await createUser(payload, (type, res) => {
     

      if (type === "success") {
        toast.success("User created successfully");

        navigate("/dashboard/users/list");
      }

      if (type === "failed") {
        toast.error(res?.message || "Failed to create user");
      }
    });
  };

  return (
    <AdminLayout
      title={"Create User"}
      desc={""}
      headerRight={<BackButton />}
    >
      <div className="px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* FIRST NAME */}
              <div>
                <label className="text-sm text-zinc-300 mb-2 block">
                  First Name
                </label>

                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
                />

                {errors.firstName && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.firstName}
                  </p>
                )}
              </div>

              {/* LAST NAME */}
              <div>
                <label className="text-sm text-zinc-300 mb-2 block">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
                />

                {errors.lastName && (
                  <p className="text-red-400 text-sm mt-2">{errors.lastName}</p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label className="text-sm text-zinc-300 mb-2 block">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
                />

                {errors.email && (
                  <p className="text-red-400 text-sm mt-2">{errors.email}</p>
                )}
              </div>

              {/* PHONE NUMBER */}
              <div>
                <label className="text-sm text-zinc-300 mb-2 block">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
                />

                {errors.phoneNumber && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-sm text-zinc-300 mb-2 block">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
                />

                {errors.password && (
                  <p className="text-red-400 text-sm mt-2">{errors.password}</p>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="text-sm text-zinc-300 mb-2 block">
                  Confirm Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white"
                />

                {errors.confirmPassword && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3 mt-8">
              <Link
                to="/dashboard/users/list"
                className="px-5 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white transition-all"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="
                  px-6 py-3 rounded-xl
                  bg-gradient-to-r from-blue-600 to-indigo-600
                  hover:from-blue-500 hover:to-indigo-500
                  text-white font-semibold
                  shadow-lg shadow-blue-900/30
                  transition-all duration-200
                  hover:scale-[1.02]
                  active:scale-[0.98]
                  cursor-pointer
                "
              >
                Create User
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
