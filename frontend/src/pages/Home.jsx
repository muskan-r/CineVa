import { useEffect, useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import Hero from "../components/home/Hero";
import MovieSection from "../components/movie/MovieSection";
import Genres from "../components/home/Genres";
import WhyChooseUs from "../components/home/WhyChooseUs";

import {
  getTrendingMovies,
  getTopRatedMovies,
  getLatestMovies,
} from "../services/movieService";

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [latestMovies, setLatestMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const [trending, topRated, latest] = await Promise.all([
        getTrendingMovies(),
        getTopRatedMovies(),
        getLatestMovies(),
      ]);

      setTrendingMovies(trending);
      setTopRatedMovies(topRated);
      setLatestMovies(latest);
    } catch (error) {
      console.error("Error loading movies:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout noPadding>
        <div className="flex h-screen items-center justify-center bg-zinc-950">
          <h1 className="text-3xl font-bold text-white">
            Loading Movies...
          </h1>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout noPadding>
      <div className="min-h-screen bg-zinc-950">

        <Hero />

        <MovieSection
          title="🔥 Trending Movies"
          subtitle="Discover what's trending around the world."
          movies={trendingMovies}
        />

        <MovieSection
          title="⭐ Top Rated Movies"
          subtitle="Highest rated movies."
          movies={topRatedMovies}
        />

        <MovieSection
          title="🆕 Latest Movies"
          subtitle="Recently released movies."
          movies={latestMovies}
        />

        <Genres />

        <WhyChooseUs />

      </div>
    </MainLayout>
  );
};

export default Home;