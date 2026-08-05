import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import MovieCard from "../components/movie/MovieCard";

import { getFavorites } from "../services/favoriteService";

const Favorites = () => {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {

    try {

      const data = await getFavorites();

      setMovies(data);

    } catch (error) {

      console.log(error);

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

            Loading Favorites...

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

          My Favorite Movies

        </h1>

        {

          movies.length === 0 ? (

            <h2 className="text-center text-2xl text-zinc-400">

              No favorite movies yet ❤️

            </h2>

          ) : (

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

              {

                movies.map((movie)=>(

                  <MovieCard
                    key={movie.movieId}
                    movie={movie}
                  />

                ))

              }

            </div>

          )

        }

      </div>

    </div>

  );

};

export default Favorites;