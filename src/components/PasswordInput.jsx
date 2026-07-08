import { useState } from "react";

function PasswordInput({
  label,
  value,
  onChange,
  placeholder,
}) {
  const [showPassword, setShowPassword] =
    useState(false);

  return (
    <div className="mb-4">
      <label className="block mb-2 font-medium">
        {label}
      </label>

      <div className="relative">
        <input
          type={
            showPassword ? "text" : "password"
          }
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <button
          type="button"
          onClick={() =>
            setShowPassword(!showPassword)
          }
          className="absolute right-4 top-4 text-blue-600 font-semibold"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;