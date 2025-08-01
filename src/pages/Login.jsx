import React, { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async (event) => {
    event.preventDefault();

    console.log("Form submitted:", { name, email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg">
        <div className="bg-gray-800 text-white text-2xl font-semibold px-8 py-4 rounded-t-lg text-center">
          {signState}
        </div>
        <div className="px-8 py-10">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            {signState === "Sign In" ? "Welcome Back" : "Create an Account"}
          </h2>
          <form className="space-y-5" onSubmit={handleAuth}>
            {signState === "Sign Up" && (
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-4 flex items-center text-gray-500 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              {signState}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-600">
            {signState === "Sign In" ? (
              <>
                New to Password Vault?{" "}
                <span
                  onClick={() => setSignState("Sign Up")}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Sign Up Now
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span
                  onClick={() => setSignState("Sign In")}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Sign In Now
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;