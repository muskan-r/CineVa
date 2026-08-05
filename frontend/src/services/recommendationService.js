import API from "../api/axios";

// ------------------------------------
// Get Recommendations by Movie ID
// ------------------------------------

export const getRecommendations = async (movieId) => {
  const response = await API.get(`/recommend/${movieId}`);
  return response.data;
};