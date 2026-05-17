import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaFingerprint,
} from "react-icons/fa";

import { MdFace } from "react-icons/md";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Register
  const handleRegister = (e) => {
    e.preventDefault();

    // Save User Locally
    localStorage.setItem("smarttripUser", JSON.stringify(formData));

    alert("Registration Successful!");

    // Redirect to Login
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Register Card */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 w-[90%] max-w-md shadow-2xl"
      >

        {/* Heading */}
        <div className="text-center">

          <h1 className="text-5xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-4 text-gray-300">
            Start planning smarter journeys today.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleRegister}
          className="mt-10 flex flex-col gap-6"
        >

          {/* Username */}
          <div className="flex items-center gap-4 bg-white/10 border border-white/10 rounded-2xl px-5 py-4">

            <FaUser className="text-cyan-400" />

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="bg-transparent outline-none w-full text-white"
              required
            />

          </div>

          {/* Email */}
          <div className="flex items-center gap-4 bg-white/10 border border-white/10 rounded-2xl px-5 py-4">

            <FaEnvelope className="text-cyan-400" />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="bg-transparent outline-none w-full text-white"
              required
            />

          </div>

          {/* Password */}
          <div className="flex items-center gap-4 bg-white/10 border border-white/10 rounded-2xl px-5 py-4">

            <FaLock className="text-cyan-400" />

            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              className="bg-transparent outline-none w-full text-white"
              required
            />

          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="bg-gradient-to-r from-cyan-400 to-blue-600 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/30"
          >
            Register
          </button>

        </form>

        {/* Forgot Password */}
        <div className="text-right mt-4">
          <span className="text-cyan-400 cursor-pointer text-sm">
            Forgot Password?
          </span>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">

          <div className="flex-1 h-[1px] bg-white/20"></div>

          <span className="text-gray-300 text-sm">
            OR CONTINUE WITH
          </span>

          <div className="flex-1 h-[1px] bg-white/20"></div>

        </div>

        {/* Biometric Login */}
        <div className="flex justify-center gap-6">

          <button
            className="bg-white/10 border border-white/10 hover:border-cyan-400 transition p-4 rounded-2xl text-3xl"
          >
            <MdFace className="text-cyan-400" />
          </button>

          <button
            className="bg-white/10 border border-white/10 hover:border-cyan-400 transition p-4 rounded-2xl text-3xl"
          >
            <FaFingerprint className="text-cyan-400" />
          </button>

        </div>

      </motion.div>

    </div>
  );
}

export default Register;