import { FaHeart, FaStar, FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  // Don't render if movie is undefined
  if (!movie) return null;

  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40 hover:shadow-2xl hover:shadow-red-500/20">

      {/* Poster */}
      <div className="relative overflow-hidden">
        <img
          src={
            movie.poster_url
              ? movie.poster_url
              : "https://placehold.co/500x750?text=No+Poster"
          }
          alt={movie.title}
          onError={(e) => {
            e.target.src =
              "https://placehold.co/500x750?text=No+Poster";
          }}
          className="h-[360px] w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition duration-300 group-hover:opacity-100">
          <Link
            to={`/movie/${movie.movieId}`}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition hover:scale-110"
          >
            <FaPlay />
          </Link>
        </div>

        {/* Popularity */}
        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-yellow-500 px-3 py-1 text-sm font-semibold text-black">
          <FaStar />
          {movie.popularity
            ? movie.popularity.toFixed(1)
            : "N/A"}
        </div>

        {/* Favorite */}
        <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-red-600">
          <FaHeart />
        </button>
      </div>

      {/* Content */}
      <div className="space-y-3 p-5">
        <h3 className="truncate text-xl font-bold text-white">
          {movie.title}
        </h3>

        <div className="flex items-center justify-between text-sm text-zinc-400">
          <span>
            {movie.release_date
              ? movie.release_date.substring(0, 4)
              : "N/A"}
          </span>
        </div>

        <Link
          to={`/movie/${movie.movieId}`}
          className="block w-full rounded-xl border border-red-600 py-3 text-center font-semibold text-red-500 transition hover:bg-red-600 hover:text-white"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;