import { useId } from "react";

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  icon,
  error = "",
  required = false,
  disabled = false,
  autoComplete = "off",
}) => {
  const id = useId();

  return (
    <div className="w-full">
      <div className="relative">
        {/* Input */}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder=" "
          disabled={disabled}
          autoComplete={autoComplete}
          className={`peer w-full h-14 rounded-2xl bg-white/5 border px-14 pr-5 text-white placeholder-transparent outline-none transition-all duration-300
          ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
              : "border-white/10 hover:border-red-400/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
          }`}
        />

        {/* Icon */}

        {icon && (
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors duration-300 peer-focus:text-red-500">
            {icon}
          </div>
        )}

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
          {required && <span className="text-red-500"> *</span>}
        </label>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;