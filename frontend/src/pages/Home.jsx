// import React from "react";
// import { NavLink } from "react-router-dom";
// import { Brain, Code2, UserCheck, Trophy } from "lucide-react";

// export default function Home() {
//   return (
//     <section className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#3B0764] text-white flex flex-col items-center justify-center px-6 py-12">
      
//       {/* Hero Section */}
//       <div className="max-w-5xl mx-auto text-center">
//         <h1 className="text-5xl font-extrabold mb-6 leading-tight">
//           Boost Your <span className="text-purple-400">Career Journey</span>
//         </h1>
//         <p className="text-gray-300 mb-8 text-lg">
//           Prepare for <span className="text-purple-300 font-semibold">Aptitude</span>, 
//           <span className="text-green-300 font-semibold"> Programming</span>, and 
//           <span className="text-blue-300 font-semibold"> HR Rounds</span> in one place.  
//           Practice, get AI feedback, and gamify your learning journey!
//         </p>

//         <div className="flex gap-6 justify-center">
//           <NavLink
//             to="/login"
//             className="px-8 py-3 bg-purple-500 text-black font-semibold rounded-lg hover:bg-purple-400 transition"
//           >
//             Login
//           </NavLink>
//           <NavLink
//             to="/signup"
//             className="px-8 py-3 border border-purple-400 text-purple-400 font-semibold rounded-lg hover:bg-purple-400 hover:text-black transition"
//           >
//             Sign Up
//           </NavLink>
//         </div>

//         {/* Gamification Note */}
//         {/* <div className="flex items-center gap-2 mt-6 justify-center text-yellow-400 font-semibold">
//           <Trophy size={22} />
//           <span>Earn points, badges & track progress as you practice!</span>
//         </div> */}
//       </div>

//       {/* Features Section */}
//       <div className="mt-15 max-w-6xl text-center">
//         <h2 className="text-3xl font-bold mb-10">What You Can Do</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
//           <div className="bg-[#1E1B4B] p-6 rounded-xl shadow hover:shadow-lg transition border border-purple-700">
//             <Brain className="mx-auto text-purple-300 mb-4" size={48} />
//             <h3 className="text-xl font-semibold mb-2">Aptitude Rounds</h3>
//             <p className="text-gray-300">Sharpen your problem-solving and logical thinking skills.</p>
//           </div>

//           <div className="bg-[#1E1B4B] p-6 rounded-xl shadow hover:shadow-lg transition border border-purple-700">
//             <Code2 className="mx-auto text-green-300 mb-4" size={48} />
//             <h3 className="text-xl font-semibold mb-2">Programming Rounds</h3>
//             <p className="text-gray-300">Solve coding challenges with real-time AI code review.</p>
//           </div>

//           <div className="bg-[#1E1B4B] p-6 rounded-xl shadow hover:shadow-lg transition border border-purple-700">
//             <UserCheck className="mx-auto text-blue-300 mb-4" size={48} />
//             <h3 className="text-xl font-semibold mb-2">HR Rounds</h3>
//             <p className="text-gray-300">Prepare for interviews & build confidence to crack HR rounds.</p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }


import React from "react";
import { NavLink } from "react-router-dom";
import { Brain, Code2, UserCheck, Trophy } from "lucide-react";
import { useAuth } from "../store/auth";

export default function Home() {
  const { isLoggedIn } = useAuth();
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#2A1759] text-white flex flex-col items-center px-6 py-20 overflow-hidden">
      
      {/* Hero Section */}
      <div className="max-w-5xl text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-wide">
          Boost Your{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-violet-500 bg-clip-text text-transparent animate-pulse">
            Career Journey
          </span>
        </h1>
        <p className="text-gray-300 mb-10 text-lg leading-relaxed">
          Prepare for{" "}
          <span className="text-purple-300 font-semibold">Aptitude</span>,{" "}
          <span className="text-green-300 font-semibold">Programming</span>, and{" "}
          <span className="text-blue-300 font-semibold">HR Rounds</span> — all in one place.  
          Practice, get AI feedback, and gamify your growth with real progress tracking.
        </p>

        {/* Buttons */}
        {/* <div className="flex gap-6 justify-center">
          <NavLink
            to="/login"
            className="px-8 py-3 font-semibold rounded-lg 
              bg-gradient-to-r from-purple-500 via-violet-500 to-pink-400
              text-black shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(216,180,254,0.6)] 
              hover:scale-105 transition-all duration-300"
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className="px-8 py-3 font-semibold rounded-lg border border-purple-400 text-purple-300 
              hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-black 
              hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300"
          >
            Sign Up
          </NavLink>
        </div> */}

        {/* Buttons */}
<div className="flex gap-6 justify-center">
  {!isLoggedIn ? (
    <>
      <NavLink
        to="/login"
        className="px-8 py-3 font-semibold rounded-lg 
          bg-gradient-to-r from-purple-500 via-violet-500 to-pink-400
          text-black shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(216,180,254,0.6)] 
          hover:scale-105 transition-all duration-300"
      >
        Login
      </NavLink>

      <NavLink
        to="/signup"
        className="px-8 py-3 font-semibold rounded-lg border border-purple-400 text-purple-300 
          hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-black 
          hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300"
      >
        Sign Up
      </NavLink>
    </>
  ) : (
    <>
      <NavLink
        to="/dashboard"
        className="px-8 py-3 font-semibold rounded-lg 
          bg-gradient-to-r from-green-400 via-emerald-500 to-green-600
          text-black shadow-[0_0_20px_rgba(52,211,153,0.4)] hover:scale-105 transition-all duration-300"
      >
        Go to Dashboard
      </NavLink>

      <NavLink
        to="/logout"
        className="px-8 py-3 font-semibold rounded-lg border border-red-400 text-red-300 
          hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-black 
          hover:shadow-[0_0_20px_rgba(248,113,113,0.4)] hover:scale-105 transition-all duration-300"
      >
        Logout
      </NavLink>
    </>
  )}
</div>


        
      </div>

      {/* Divider Glow */}
      <div className="w-40 h-1 mb-16 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse"></div>

      {/* Features Section */}
      <div className="max-w-6xl w-full text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 tracking-wide">
          What You Can Do
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Aptitude */}
          <div className="group relative bg-[#1E1B4B]/80 backdrop-blur-xl p-8 rounded-2xl border border-purple-600 shadow-lg hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition-all duration-500 hover:-translate-y-2">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-700/20 to-pink-600/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
            <Brain className="mx-auto text-purple-300 mb-4 group-hover:scale-110 transition-transform duration-300" size={50} />
            <h3 className="text-xl font-semibold mb-3 text-purple-200 group-hover:text-purple-100 transition">
              Aptitude Rounds
            </h3>
            <p className="text-gray-300">Sharpen your problem-solving and logical reasoning abilities.</p>
          </div>

          {/* Programming */}
          <div className="group relative bg-[#1E1B4B]/80 backdrop-blur-xl p-8 rounded-2xl border border-green-600 shadow-lg hover:shadow-[0_0_35px_rgba(74,222,128,0.5)] transition-all duration-500 hover:-translate-y-2">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-700/20 to-emerald-600/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
            <Code2 className="mx-auto text-green-300 mb-4 group-hover:scale-110 transition-transform duration-300" size={50} />
            <h3 className="text-xl font-semibold mb-3 text-green-200 group-hover:text-green-100 transition">
              Programming Rounds
            </h3>
            <p className="text-gray-300">Solve challenges and get instant AI-powered code review.</p>
          </div>

          {/* HR */}
          <div className="group relative bg-[#1E1B4B]/80 backdrop-blur-xl p-8 rounded-2xl border border-blue-600 shadow-lg hover:shadow-[0_0_35px_rgba(96,165,250,0.5)] transition-all duration-500 hover:-translate-y-2">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-700/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
            <UserCheck className="mx-auto text-blue-300 mb-4 group-hover:scale-110 transition-transform duration-300" size={50} />
            <h3 className="text-xl font-semibold mb-3 text-blue-200 group-hover:text-blue-100 transition">
              HR Rounds
            </h3>
            <p className="text-gray-300">Boost your interview confidence with scenario-based HR practice.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

