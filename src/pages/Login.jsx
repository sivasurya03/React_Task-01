import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import PasswordInput from "../components/PasswordInput";
import { validateEmail, validatePassword,} from "../utils/validation";

function Login() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!form.password.trim()) {
      toast.error("Password is required");
      return;
    }

    if (!validateEmail(form.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    
    if (!validatePassword(form.password)) {
      toast.error("Password must contain uppercase, lowercase, number and special character");
      return;

    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success("Login Successful");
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
        <h1 className="text-3xl sm:text-4xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Login to continue
        </p>

        <form
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <input
            type="email"
            autoComplete="off"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full p-4 border rounded-2xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <PasswordInput
            label="Password"
            placeholder="Enter Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <div className="flex justify-between items-center mb-5 text-sm">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                checked={form.remember}
                onChange={(e) =>
                  setForm({
                    ...form,
                    remember: e.target.checked,
                  })
                }
              />
              Remember Me
            </label>

            <Link
              to="/forgot-password"
              className="text-blue-600 hover:text-blue-800"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>
        </form>

        <p className="text-center mt-5">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 font-bold"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;