// import React, { useState } from 'react';
// import { useNavigate } from "react-router-dom";
// import { useAuth } from '../store/auth';

// export default function Signup() {
//   const [user, setUser] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     password: ""
//   });

//   const navigate = useNavigate();
//   const { storetokenInLs } = useAuth();

//   const handleInput = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log(user);
//     try {
//       const response = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: {
//           'Content-Type': "application/json",
//         },
//         body: JSON.stringify(user)
//       });

//       const res_data = await response.json();
//       console.log(`res from server`, res_data);

//       if (response.ok) {
//         storetokenInLs(res_data.token);
//         setUser({
//           username: "",
//           email: "",
//           phone: "",
//           password: "",
//         });
//         navigate("/login");
//       } else {
//         alert(res_data.extraDetails ? res_data.extraDetails : res_data.message);
//       }

//     } catch (error) {
//       console.log("register", error);
//     }
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-[#1F1C2C] via-[#2D2B4E] to-[#928DAB] flex items-center justify-center px-4">
//       <div className="bg-[#1F1C2C] border border-[#2D2B4E] p-8 rounded-lg shadow-lg w-full max-w-md">
//         <h2 className="text-3xl font-bold text-center text-[#928DAB] mb-8">Create Your Account</h2>

//         <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
//           <div>
//             <label htmlFor="username" className="block text-[#d1cfe9] font-medium">Username</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={user.username}
//               onChange={handleInput}
//               placeholder=""
//               className="mt-1 w-full px-4 py-2 bg-[#2D2B4E] text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#928DAB]"
//               required
//             />
//           </div>

//           <div>
//             <label htmlFor="email" className="block text-[#d1cfe9] font-medium">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={user.email}
//               onChange={handleInput}
//               className="mt-1 w-full px-4 py-2 bg-[#2D2B4E] text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#928DAB]"
//               required
//             />
//           </div>

//           <div>
//             <label htmlFor="phone" className="block text-[#d1cfe9] font-medium">Phone</label>
//             <input
//               type="number"
//               id="phone"
//               name="phone"
//               value={user.phone}
//               onChange={handleInput}
//               className="mt-1 w-full px-4 py-2 bg-[#2D2B4E] text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#928DAB]"
//               required
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-[#d1cfe9] font-medium">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={user.password}
//               onChange={handleInput}
//               className="mt-1 w-full px-4 py-2 bg-[#2D2B4E] text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#928DAB]"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-[#928DAB] text-black font-semibold py-2 rounded-md hover:bg-[#7e7898] transition duration-300"
//           >
//             Register
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function Signup() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const navigate = useNavigate();
  const { storetokenInLs } = useAuth();

  const handleInput = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(user);
    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const res_data = await response.json();
      console.log(`res from server`, res_data);

      if (response.ok) {
        storetokenInLs(res_data.token);
        setUser({ username: "", email: "", phone: "", password: "" });
        navigate("/login");
      } else {
        alert(res_data.extraDetails ? res_data.extraDetails : res_data.message);
      }
    } catch (error) {
      console.log("register", error);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#2A1759] flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* ✨ Soft Glow Background Circles */}
      <div className="absolute w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
      <div className="absolute w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-3xl bottom-0 right-0 animate-pulse"></div>

      {/* 🟣 Signup Card */}
      <div className="relative bg-[#1C1A34]/90 border border-[#5B4FA0]/40 backdrop-blur-xl p-10 rounded-2xl shadow-[0_0_30px_rgba(127,90,240,0.2)] w-full max-w-md transition-transform duration-500 hover:scale-[1.02]">
        <h2 className="text-3xl font-extrabold text-center mb-8 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-500 bg-clip-text text-transparent">
          Create Your Account
        </h2>

        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">
          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-[#D6D3F0] font-medium mb-1">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={user.username}
              onChange={handleInput}
              required
              className="w-full px-4 py-2.5 rounded-md bg-[#2A2750]/80 border border-purple-700/40 text-white 
                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition duration-300 placeholder-gray-400"
              placeholder="Enter your username"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-[#D6D3F0] font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={user.email}
              onChange={handleInput}
              required
              className="w-full px-4 py-2.5 rounded-md bg-[#2A2750]/80 border border-purple-700/40 text-white 
                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition duration-300 placeholder-gray-400"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-[#D6D3F0] font-medium mb-1">
              Phone
            </label>
            <input
              type="number"
              id="phone"
              name="phone"
              value={user.phone}
              onChange={handleInput}
              required
              className="w-full px-4 py-2.5 rounded-md bg-[#2A2750]/80 border border-purple-700/40 text-white 
                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition duration-300 placeholder-gray-400"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-[#D6D3F0] font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={user.password}
              onChange={handleInput}
              required
              className="w-full px-4 py-2.5 rounded-md bg-[#2A2750]/80 border border-purple-700/40 text-white 
                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition duration-300 placeholder-gray-400"
              placeholder="Create your password"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-3 mt-4 rounded-lg font-semibold text-black bg-gradient-to-r from-purple-400 via-violet-500 to-pink-400 
              shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(216,180,254,0.6)] hover:scale-[1.03] transition-all duration-300"
          >
            Register
          </button>
        </form>
      </div>
    </section>
  );
}
