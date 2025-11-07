"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const result = await signIn("credentials", {
      redirect: false,
      phone,
      password,
    });

    if (result?.error) {
      setError("Invalid phone number or password");
    } else {
      window.location.href = "/"; // Redirect after login
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 🌆 Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-75"
        style={{
          backgroundImage: "url('/assets/signbg.png')",
        }}
      ></div>

      {/* 🔵 Optional gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-transparent to-blue-900/50"></div>

      {/* 🌟 Login Card */}
      <div className="relative z-10 bg-white/90 p-8 rounded-2xl shadow-2xl w-[380px] text-center backdrop-blur-md">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Welcome Back 👋</h1>
        <p className="text-gray-600 mb-8">Sign in with your phone number</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition"
          >
            Sign In
          </button>

          {error && <p className="text-red-500 mt-3">{error}</p>}
        </form>
      </div>
    </div>
  );
}
