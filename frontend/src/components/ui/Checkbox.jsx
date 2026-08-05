const Checkbox = ({
  id,
  name,
  label,
  checked = false,
  onChange,
  disabled = false,
}) => {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-center gap-3 select-none ${
        disabled ? "opacity-60 cursor-not-allowed" : ""
      }`}
    >
      <div className="relative">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer sr-only"
        />

        <div
          className="
            flex h-5 w-5 items-center justify-center
            rounded-md
            border
            border-zinc-600
            bg-zinc-900
            transition-all
            duration-300
            peer-checked:border-red-500
            peer-checked:bg-red-600
            peer-focus:ring-2
            peer-focus:ring-red-500/30
          "
        >
          <svg
            className="
              h-3.5
              w-3.5
              scale-0
              text-white
              transition-transform
              duration-200
              peer-checked:scale-100
            "
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <span className="text-sm text-zinc-300">
        {label}
      </span>
    </label>
  );
};

export default Checkbox;