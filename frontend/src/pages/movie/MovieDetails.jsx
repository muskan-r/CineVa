import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaStar,
  FaHeart,
  FaPlay,
  FaArrowLeft,
  FaClock,
  FaFilm,
  FaUserTie,
} from "react-icons/fa";

import Navbar from "../../components/layout/Navbar";
import { getMovieDetails } from "../../services/movieService";
import { addFavorite } from "../../services/favoriteService";
import { addWatchLater } from "../../services/watchLaterService";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    try {
      setLoading(true);

      const response = await getMovieDetails(id);

      if (response.success) {
        setMovie(response);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
    try {
      const response = await addFavorite(movie.movieId);

      alert(response.message);

    } catch (error) {
      console.error(error);

      alert("Failed to add favorite.");
    }
  };

  const handleWatchLater = async () => {
    try {
      const response = await addWatchLater(movie.movieId);

      alert(response.message);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message || "Failed to add Watch Later."
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Navbar />
        <div className="flex h-screen items-center justify-center">
          <h1 className="text-3xl font-bold text-white">
            Loading Movie...
          </h1>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Navbar />
        <div className="flex h-screen flex-col items-center justify-center">
          <h1 className="text-3xl font-bold text-white">
            Movie Not Found
          </h1>

          <Link
            to="/"
            className="mt-8 rounded-xl bg-red-600 px-6 py-3 text-white"
          >
            Back Home
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-zinc-400 hover:text-white"
        >
          <FaArrowLeft />
          Back
        </Link>

        <div className="grid gap-10 lg:grid-cols-[350px_1fr]">

          {/* Poster */}

          <div>

            <img
              src={
                movie.poster_url ||
                "https://placehold.co/500x750?text=No+Poster"
              }
              alt={movie.title}
              className="w-full rounded-3xl shadow-2xl"
            />

          </div>

          {/* Details */}

          <div>

            <h1 className="text-5xl font-black">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="mt-3 italic text-red-400">
                {movie.tagline}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-4">

              <span className="flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 font-semibold text-black">
                <FaStar />
                {movie.popularity?.toFixed(1)}
              </span>

              <span className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2">
                <FaClock />
                {movie.runtime} min
              </span>

              <span className="rounded-full bg-zinc-800 px-4 py-2">
                {movie.release_date?.substring(0, 4)}
              </span>

            </div>

            <p className="mt-8 text-lg leading-8 text-zinc-300">
              {movie.overview}
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">

              <div className="rounded-2xl bg-zinc-900 p-5">

                <h3 className="mb-2 flex items-center gap-2 text-xl font-bold">
                  <FaFilm />
                  Genres
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {movie.genres?.length > 0 ? (
                    movie.genres.map((genre, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-red-600 px-3 py-1 text-sm text-white"
                      >
                        {genre}
                      </span>
                    ))
                  ) : (
                    <p className="text-zinc-400">N/A</p>
                  )}
                </div>

              </div>

              <div className="rounded-2xl bg-zinc-900 p-5">

                <h3 className="mb-2 flex items-center gap-2 text-xl font-bold">
                  <FaUserTie />
                  Director
                </h3>

                <p className="text-zinc-400">
                  {movie.director}
                </p>

              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-zinc-900 p-5">
              <h3 className="mb-5 text-xl font-bold">
                Cast
              </h3>

              {movie.cast && movie.cast.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
                  {movie.cast.slice(0, 10).map((actor, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-zinc-800 p-3 text-center"
                    >
                      <img
                        src={
                          actor.profile_url ||
                          "https://placehold.co/150x150?text=Actor"
                        }
                        alt={actor.name}
                        className="mx-auto mb-3 h-20 w-20 rounded-full object-cover"
                      />

                      <p className="text-sm font-semibold text-white">
                        {actor.name}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-400">
                  No cast information available.
                </p>
              )}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">

              <div className="rounded-2xl bg-zinc-900 p-5">

                <h3 className="text-lg font-bold">
                  Budget
                </h3>

                <p className="mt-2 text-zinc-400">
                  $
                  {movie.budget
                    ? movie.budget.toLocaleString()
                    : "N/A"}
                </p>

              </div>

              <div className="rounded-2xl bg-zinc-900 p-5">

                <h3 className="text-lg font-bold">
                  Revenue
                </h3>

                <p className="mt-2 text-zinc-400">
                  $
                  {movie.revenue
                    ? movie.revenue.toLocaleString()
                    : "N/A"}
                </p>

              </div>

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <button
                onClick={handleWatchLater}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-8 py-4 font-semibold transition hover:bg-red-700"
              >
                <FaPlay />
                Watch Later
              </button>

              <button
                onClick={handleFavorite}
                className="flex items-center gap-2 rounded-xl border border-red-600 px-8 py-4 font-semibold text-red-500 transition hover:bg-red-600 hover:text-white"
              >
                <FaHeart />
                Add to Favorites
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default MovieDetails;