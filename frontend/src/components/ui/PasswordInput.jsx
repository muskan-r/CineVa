import { useId, useState } from "react";
import {
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineLockClosed,
} from "react-icons/hi2";

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  error = "",
  required = false,
  disabled = false,
  autoComplete = "current-password",
}) => {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full">
      <div className="relative">
        {/* Lock Icon */}

        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors duration-300 peer-focus-within:text-red-500">
          <HiOutlineLockClosed size={20} />
        </div>

        {/* Input */}

        <input
          id={id}
          name={name}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder=" "
          autoComplete={autoComplete}
          disabled={disabled}
          className={`peer w-full h-14 rounded-2xl bg-white/5 border px-14 pr-14 text-white placeholder-transparent outline-none transition-all duration-300
          ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
              : "border-white/10 hover:border-red-400/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
          }`}
        />

        {/* Floating Label */}

        <label
          htmlFor={id}
          className={`absolute left-14 bg-[#18181b] px-1 text-zinc-400 transition-all duration-200

          peer-placeholder-shown:top-1/2
          peer-placeholder-shown:-translate-y-1/2
          peer-placeholder-shown:text-base

          peer-focus:top-0
          peer-focus:-translate-y-1/2
          peer-focus:text-xs
          peer-focus:text-red-500

          ${
            value
              ? "top-0 -translate-y-1/2 text-xs text-red-500"
              : ""
          }`}
        >
          {label}
          {required && (
            <span className="text-red-500">*</span>
          )}
        </label>

        {/* Show / Hide Password */}

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-red-400"
        >
          {showPassword ? (
            <HiOutlineEyeSlash size={22} />
          ) : (
            <HiOutlineEye size={22} />
          )}
        </button>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;