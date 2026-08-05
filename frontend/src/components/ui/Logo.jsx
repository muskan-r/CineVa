import { Link } from "react-router-dom";
import { FaFilm } from "react-icons/fa";

const Logo = ({
  size = "md",
  showText = true,
}) => {
  const iconSizes = {
    sm: "h-10 w-10 text-lg",
    md: "h-12 w-12 text-xl",
    lg: "h-14 w-14 text-2xl",
  };

  const textSizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3"
    >
      {/* Logo Icon */}

      <div
        className={`
          ${iconSizes[size]}
          flex items-center justify-center
          rounded-2xl
          bg-gradient-to-br
          from-red-600
          via-red-500
          to-red-700
          shadow-lg
          shadow-red-500/30
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:rotate-6
        `}
      >
        <FaFilm className="text-white" />
      </div>

      {/* Logo Text */}

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`
              ${textSizes[size]}
              font-extrabold
              tracking-tight
              text-white
            `}
          >
            Cine
            <span className="text-red-500">
              Va
            </span>
          </span>

          <span className="text-xs tracking-[0.35em] uppercase text-zinc-400">
            Movie Recommendation
          </span>
        </div>
      )}
    </Link>
  );
};

export default Logo;