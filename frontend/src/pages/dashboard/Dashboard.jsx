import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";

import {
  FaHeart,
  FaFilm,
  FaClock,
  FaUser,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import { getFavorites } from "../../services/favoriteService";
import { getWatchLater } from "../../services/watchLaterService";

const Dashboard = () => {
  const { user } = useAuth();

  const [favorites, setFavorites] = useState([]);
  const [watchLater, setWatchLater] = useState([]);

  useEffect(() => {
    loadFavorites();
    loadWatchLater();
  }, []);

  const loadFavorites = async () => {
    try {
      const data = await getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error("Failed to load favorites:", error);
    }
  };

  const loadWatchLater = async () => {
    try {
      const data = await getWatchLater();
      setWatchLater(data);
    } catch (error) {
      console.error("Failed to load watch later:", error);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl py-10">

        <h1 className="mb-8 text-5xl font-black text-white">
          Dashboard
        </h1>

        {/* Welcome */}
        <div className="mb-10 rounded-3xl bg-zinc-900 p-8">
          <h2 className="text-3xl font-bold text-white">
            Welcome,
            <span className="text-red-500">
              {" "}
              {user?.name || "User"}
            </span>
          </h2>

          <p className="mt-3 text-zinc-400">
            Discover movies, save favorites and manage your watch later list.
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {/* Favorite Movies */}
          <div className="rounded-3xl bg-zinc-900 p-6">
            <FaHeart className="mb-4 text-4xl text-red-500" />

            <h3 className="text-4xl font-bold text-white">
              {favorites.length}
            </h3>

            <p className="text-zinc-400">
              Favorite Movies
            </p>
          </div>

          {/* Movies Viewed */}
          <div className="rounded-3xl bg-zinc-900 p-6">
            <FaFilm className="mb-4 text-4xl text-blue-500" />

            <h3 className="text-4xl font-bold text-white">
              0
            </h3>

            <p className="text-zinc-400">
              Movies Viewed
            </p>
          </div>

          {/* Watch Later */}
          <div className="rounded-3xl bg-zinc-900 p-6">
            <FaClock className="mb-4 text-4xl text-yellow-500" />

            <h3 className="text-4xl font-bold text-white">
              {watchLater.length}
            </h3>

            <p className="text-zinc-400">
              Watch Later
            </p>
          </div>

          {/* Email */}
          <div className="rounded-3xl bg-zinc-900 p-6">
            <FaUser className="mb-4 text-4xl text-green-500" />

            <h3 className="break-all text-xl font-bold text-white">
              {user?.email}
            </h3>

            <p className="text-zinc-400">
              Email
            </p>
          </div>

        </div>

      </div>
    </MainLayout>
  );
};

export default Dashboard;