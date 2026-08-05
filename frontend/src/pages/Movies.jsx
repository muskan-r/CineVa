import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import MovieCard from "../components/movie/MovieCard";

import {
  getMovies,
  getMoviesByGenre,
} from "../services/movieService";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  useEffect(() => {
    fetchMovies();
  }, [genre]);

  const fetchMovies = async () => {
    try {
      setLoading(true);

      const data = genre
        ? await getMoviesByGenre(genre)
        : await getMovies();

      setMovies(data);
    } catch (error) {
      console.log("Movie Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white">
        <Navbar />

        <div className="flex h-screen items-center justify-center">
          <h1 className="text-3xl font-bold">
            Loading Movies...
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16">

        <h1 className="mb-10 text-5xl font-black">
          {genre ? `${genre} Movies` : "All Movies"}
        </h1>

        {movies.length === 0 ? (
          <div className="text-center text-xl text-zinc-400">
            No movies found.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {movies.map((movie) => (
              <MovieCard
                key={movie.movieId}
                movie={movie}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Movies;