import API from "../api/axios";

// -------------------------
// Add Watch Later
// -------------------------
export const addWatchLater = async (movieId) => {
  const response = await API.post(`/watchlater/add/${movieId}`);
  return response.data;
};

 

// -------------------------
// Get Watch Later
// -------------------------
export const getWatchLater = async () => {
  const response = await API.get("/watchlater");
  return response.data;
};