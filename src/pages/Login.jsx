import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaLock,
  FaFingerprint,
} from "react-icons/fa";

import { MdFace } from "react-icons/md";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Normal Login
  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(
      localStorage.getItem("smarttripUser")
    );

    if (
      storedUser &&
      storedUser.email === formData.email &&
      storedUser.password === formData.password
    ) {
      alert("Login Successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  // Biometric Login
  const handleBiometricLogin = () => {

    // Simulated Biometric Authentication
    setTimeout(() => {
      alert("Biometric Authentication Successful!");
      navigate("/dashboard");
    }, 1000);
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
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 w-[90%] max-w-md shadow-2xl"
      >

        {/* Heading */}
        <div className="text-center">

          <h1 className="text-5xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-4 text-gray-300">
            Login to continue your travel journey.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="mt-10 flex flex-col gap-6"
        >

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
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="bg-transparent outline-none w-full text-white"
              required
            />

          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <span className="text-cyan-400 cursor-pointer text-sm">
              Forgot Password?
            </span>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="bg-gradient-to-r from-cyan-400 to-blue-600 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/30"
          >
            Login
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">

          <div className="flex-1 h-[1px] bg-white/20"></div>

          <span className="text-gray-300 text-sm">
            OR LOGIN WITH
          </span>

          <div className="flex-1 h-[1px] bg-white/20"></div>

        </div>

        {/* Biometric Buttons */}
        <div className="flex justify-center gap-6">

          {/* Face Recognition */}
          <button
            onClick={handleBiometricLogin}
            className="bg-white/10 border border-white/10 hover:border-cyan-400 transition p-4 rounded-2xl text-3xl"
          >
            <MdFace className="text-cyan-400" />
          </button>

          {/* Fingerprint */}
          <button
            onClick={handleBiometricLogin}
            className="bg-white/10 border border-white/10 hover:border-cyan-400 transition p-4 rounded-2xl text-3xl"
          >
            <FaFingerprint className="text-cyan-400" />
          </button>

        </div>

        {/* Footer */}
        <p className="text-center mt-8 text-gray-300">

          Don’t have an account?

          <span
            onClick={() => navigate("/register")}
            className="text-cyan-400 cursor-pointer ml-2"
          >
            Register
          </span>

        </p>

      </motion.div>

    </div>
  );
}

export default Login;