import { useState, useEffect } from "react";

import Navbar from "../components/layout/Navbar";
import MovieCard from "../components/movie/MovieCard";

import { searchMovies } from "../services/movieService";
import { getRecommendations } from "../services/recommendationService";

const Recommendations = () => {

  const [query, setQuery] = useState("");

  const [searchResults, setSearchResults] = useState([]);

  const [recommendations, setRecommendations] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState(null);

  // Search automatically
  useEffect(() => {

    const timer = setTimeout(() => {

      if (query.trim().length >= 2) {

        fetchMovies();

      } else {

        setSearchResults([]);

      }

    }, 300);

    return () => clearTimeout(timer);

  }, [query]);



  const fetchMovies = async () => {

    try {

      const data = await searchMovies(query);

      setSearchResults(data);

    } catch (error) {

      console.log(error);

    }

  };



  const handleMovieClick = async (movie) => {

    setSelectedMovie(movie);

    setQuery(movie.title);

    setSearchResults([]);

    try {

      const data = await getRecommendations(movie.movieId);

      setRecommendations(data.recommendations);

    } catch (error) {

      console.log(error);

    }

  };



  return (

    <div className="min-h-screen bg-zinc-950 text-white">

      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16">

        <h1 className="mb-10 text-5xl font-black">

          Movie Recommendations

        </h1>



        {/* Search */}

        <div className="relative max-w-xl">

          <input
            type="text"
            placeholder="Search a movie..."
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            className="w-full rounded-xl bg-zinc-900 px-5 py-4 outline-none"
          />



          {/* Dropdown */}

          {

            searchResults.length > 0 && (

              <div className="absolute z-50 mt-2 w-full rounded-xl bg-zinc-900 shadow-lg">

                {

                  searchResults.map((movie)=>(

                    <div
                      key={movie.movieId}
                      onClick={()=>handleMovieClick(movie)}
                      className="cursor-pointer border-b border-zinc-800 p-4 hover:bg-zinc-800"
                    >

                      {movie.title}

                    </div>

                  ))

                }

              </div>

            )

          }

        </div>



        {

          selectedMovie && (

            <h2 className="mt-16 mb-8 text-3xl font-bold">

              Because you liked

              <span className="text-red-500">

                {" "}

                {selectedMovie.title}

              </span>

            </h2>

          )

        }



        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {

            recommendations.map((movie)=>(

              <MovieCard
                key={movie.movieId}
                movie={movie}
              />

            ))

          }

        </div>

      </div>

    </div>

  );

};

export default Recommendations;