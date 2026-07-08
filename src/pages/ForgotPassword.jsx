import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { validateEmail } from "../utils/validation";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success(
        "Reset Link Sent Successfully"
      );
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center px-4 sm:px-6 md:px-8">
      <div
        className="
          w-full
          max-w-sm
          sm:max-w-md
          md:max-w-lg
          lg:max-w-xl
          bg-white/90
          backdrop-blur-lg
          shadow-2xl
          rounded-3xl
          p-6
          sm:p-8
          md:p-10
          hover:scale-105
          transition-all
          duration-500
        "
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">
          Forgot Password
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Enter your registered email address
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 border border-gray-300 rounded-2xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading
              ? "Sending..."
              : "Send Reset Link"}
          </button>
        </form>

        <p className="text-center mt-5">
          <Link
            to="/"
            className="text-blue-600 font-bold hover:text-blue-800"
          >
            Back To Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;