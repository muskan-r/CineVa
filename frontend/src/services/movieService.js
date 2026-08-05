import API from "../api/axios";

// -------------------------------
// Get All Movies
// -------------------------------

export const getMovies = async () => {
  const response = await API.get("/movies");
  return response.data;
};

// -------------------------------
// Get Trending Movies
// -------------------------------

export const getTrendingMovies = async () => {
  const response = await API.get("/movies/trending");
  return response.data;
};

// -------------------------------
// Get Top Rated Movies
// -------------------------------

export const getTopRatedMovies = async () => {
  const response = await API.get("/movies/top-rated");
  return response.data;
};

// -------------------------------
// Get Latest Movies
// -------------------------------

export const getLatestMovies = async () => {
  const response = await API.get("/movies/latest");
  return response.data;
};

// -------------------------------
// Get Single Movie
// -------------------------------

export const getMovieDetails = async (movieId) => {
  const response = await API.get(`/movie/${movieId}`);
  return response.data;
};

// -------------------------------
// Search Movies
// -------------------------------

export const searchMovies = async (query) => {
  const response = await API.get(`/search?query=${query}`);
  return response.data;
};

// -------------------------------
// Get Movies By Genre
// -------------------------------

export const getMoviesByGenre = async (genre) => {
  const response = await API.get(`/movies/genre/${genre}`);
  return response.data;
};