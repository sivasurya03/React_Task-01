import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaUser, FaEnvelope } from "react-icons/fa";

import PasswordInput from "../components/PasswordInput";
import {
  validateEmail,
  validatePassword,
} from "../utils/validation";

function Signup() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const getPasswordStrength = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    return score;
  };

  const strength = getPasswordStrength(
    form.password
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (!form.email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!validateEmail(form.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if (!form.password.trim()) {
      toast.error("Password is required");
      return;
    }

    if (!validatePassword(form.password)) {
      toast.error(
        "Password must contain uppercase, lowercase, number and special character"
      );
      return;
    }

    if (!form.confirmPassword.trim()) {
      toast.error("Confirm Password is required");
      return;
    }

    if (
      form.password !== form.confirmPassword
    ) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success(
        "Account Created Successfully"
      );
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center px-4 sm:px-6 md:px-8">
      <div
        className="
          w-full
          max-w-sm
          sm:max-w-md
          md:max-w-lg
          lg:max-w-xl
          bg-white/80
          backdrop-blur-xl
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
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Join us today
        </p>

        <form
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <div className="relative mb-4">
            <FaUser className="absolute left-4 top-5 text-gray-400" />

            <input
              type="text"
              autoComplete="off"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              className="w-full pl-12 p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="relative mb-4">
            <FaEnvelope className="absolute left-4 top-5 text-gray-400" />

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
              className="w-full pl-12 p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <PasswordInput
            label="Password"
            placeholder="Create Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          {form.password && (
            <>
              <div className="h-3 bg-gray-200 rounded-full mb-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${
                    strength <= 2
                      ? "bg-red-500 w-1/4"
                      : strength <= 4
                      ? "bg-yellow-500 w-3/4"
                      : "bg-green-500 w-full"
                  }`}
                ></div>
              </div>

              {strength === 5 && (
                <p className="text-green-600 font-semibold text-sm mb-3">
                  Strong Password 💪
                </p>
              )}

              <div className="text-sm mb-4 bg-gray-100 p-4 rounded-xl shadow-sm">
                <p className={form.password.length >= 8 ? "text-green-600" : "text-red-500"}>
                  ✓ Minimum 8 Characters
                </p>

                <p className={/[A-Z]/.test(form.password) ? "text-green-600" : "text-red-500"}>
                  ✓ One Uppercase Letter
                </p>

                <p className={/[a-z]/.test(form.password) ? "text-green-600" : "text-red-500"}>
                  ✓ One Lowercase Letter
                </p>

                <p className={/[0-9]/.test(form.password) ? "text-green-600" : "text-red-500"}>
                  ✓ One Number
                </p>

                <p className={/[@$!%*?&]/.test(form.password) ? "text-green-600" : "text-red-500"}>
                  ✓ One Special Character
                </p>
              </div>
            </>
          )}

          <PasswordInput
            label="Confirm Password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value,
              })
            }
          />

          {form.confirmPassword &&
            form.password !== form.confirmPassword && (
              <p className="text-red-500 text-sm mb-4">
                Passwords do not match
              </p>
            )}

          {form.confirmPassword &&
            form.password === form.confirmPassword && (
              <p className="text-green-600 text-sm mb-4">
                Passwords Match ✅
              </p>
            )}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3
              sm:py-4
              bg-gradient-to-r
              from-purple-600
              to-indigo-600
              text-white
              rounded-2xl
              font-semibold
              hover:shadow-xl
              hover:scale-[1.02]
              transition-all
              duration-300
              disabled:bg-gray-400
              disabled:cursor-not-allowed
            "
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-blue-600 font-bold hover:text-blue-800"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;