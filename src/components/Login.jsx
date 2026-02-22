import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  // 🔐 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/services");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // 🆕 SIGN UP
  const handleSignUp = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage("Account created successfully 🎉 Please login.");
      setIsSignUp(false);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // 🔄 RESET PASSWORD
  const handleForgotPassword = async () => {
    if (!email) {
      setMessage("Please enter your email first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent successfully 📩");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b')",
      }}
    >
      <div className="absolute inset-0 bg-blue-900 bg-opacity-60"></div>

      <form
        onSubmit={isSignUp ? handleSignUp : handleLogin}
        className="relative bg-white p-10 rounded-2xl shadow-2xl w-96 z-10"
      >
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-2">
          🎓 {isSignUp ? "Create Teacher Account" : "Welcome Teacher"}
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Attendly
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="School Email"
          className="border border-blue-300 p-3 mb-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="border border-blue-300 p-3 mb-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Forgot Password (Only in Login Mode) */}
        {!isSignUp && (
          <div className="text-right mb-4">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </button>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition duration-300 text-white p-3 w-full rounded-lg font-semibold"
        >
          {isSignUp ? "Create Account" : "Login"}
        </button>

        {/* Toggle SignUp / Login */}
        <div className="text-center mt-4">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setMessage("");
            }}
            className="text-blue-700 font-semibold hover:underline"
          >
            {isSignUp
              ? "Already have an account? Login"
              : "New Teacher? Create Account"}
          </button>
        </div>

        {/* Message */}
        {message && (
          <p className="text-center text-sm mt-4 text-red-600">
            {message}
          </p>
        )}

        <div className="text-center mt-4 text-sm text-gray-500">
          📚 Empowering Classrooms Digitally
        </div>
      </form>
    </div>
  );
};

export default Login;
