import API from "../api/axios";

// ------------------------------------
// Get Favorites
// ------------------------------------

export const getFavorites = async () => {
  const response = await API.get("/favorites");
  return response.data;
};

// ------------------------------------
// Add Favorite
// ------------------------------------

export const addFavorite = async (movieId) => {
  const response = await API.post(`/favorites/${movieId}`);
  return response.data;
};

// ------------------------------------
// Remove Favorite
// ------------------------------------

export const removeFavorite = async (movieId) => {
  const response = await API.delete(`/favorites/${movieId}`);
  return response.data;
};