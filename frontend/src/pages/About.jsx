import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#2A1759] text-white flex flex-col justify-center px-6 py-16 relative overflow-hidden">
      
      {/* Animated Background Glow */}
      <div className="absolute w-[800px] h-[800px] bg-purple-500/20 rounded-full blur-3xl -top-40 -left-40 animate-pulse"></div>
      <div className="absolute w-[600px] h-[600px] bg-pink-600/20 rounded-full blur-3xl bottom-0 right-0 animate-pulse"></div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left: Text Section */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(216,180,254,0.4)]">
            About CareerPrep
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            <span className="text-pink-400 font-semibold">CareerPrep</span> is a smart and interactive platform designed to help students 
            and freshers prepare effectively for placement drives, coding challenges, and HR interviews.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our mission is simple — <span className="text-purple-300 font-semibold">to bridge the gap between learning and hiring</span>. 
            We bring together aptitude quizzes, coding practice, and AI-powered HR training into one beautiful, easy-to-use interface.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed">
            Whether you are brushing up before a campus placement or improving your communication confidence, 
            <span className="text-pink-400"> CareerPrep </span> ensures you’re interview-ready — with insights, analytics, and motivation to keep growing.
          </p>
        </motion.div>

        {/* Right: Floating Visuals */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex flex-col items-center justify-center relative"
        >
          <div className="w-[320px] h-[320px] bg-gradient-to-tr from-purple-500/40 to-pink-500/30 rounded-full blur-2xl absolute"></div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="relative bg-[#1C1A34]/80 border border-purple-600/30 backdrop-blur-lg shadow-[0_0_40px_rgba(168,85,247,0.3)] rounded-2xl p-8 text-center max-w-sm"
          >
            <h2 className="text-2xl font-bold text-purple-300 mb-4">What Makes Us Different?</h2>
            <p className="text-gray-300">
              <span className="text-pink-300 font-semibold">AI-powered learning</span> that adapts to your strengths, gamified challenges 
              for engagement, and personalized interview preparation designed by real mentors.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Mission + Values Section */}
      <div className="relative z-10 max-w-6xl mx-auto mt-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl font-bold text-pink-300 mb-4"
        >
          Our Vision
        </motion.h2>
        <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-lg">
          We aim to make placement preparation accessible and enjoyable for every student. 
          <span className="text-purple-400"> Learn smart, practice consistently, and grow confidently — </span> 
          because every career deserves a strong start.
        </p>
      </div>

     
      {/* Footer */}
      <div className="relative z-10 mt-24 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} CareerPrep — Empowering Future Innovators 💜</p>
      </div>
    </section>
  );
}
