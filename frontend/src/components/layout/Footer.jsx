import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

const Footer = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <footer className="border-t border-zinc-800 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* Top Section */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-wide text-red-600">
              CineVa
            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-400">
              Discover your next favorite movie with personalized
              AI-powered recommendations. Search, explore and enjoy
              thousands of movies in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-zinc-400">

              <li>
                <Link
                  to="/"
                  className="transition duration-300 hover:text-red-500"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/movies"
                  className="transition duration-300 hover:text-red-500"
                >
                  Movies
                </Link>
              </li>

              {isAuthenticated ? (
                <>
                  <li>
                    <Link
                      to="/dashboard"
                      className="transition duration-300 hover:text-red-500"
                    >
                      Dashboard
                    </Link>
                  </li>

                  <li>
                    <button
                      onClick={logout}
                      className="transition duration-300 hover:text-red-500"
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="transition duration-300 hover:text-red-500"
                    >
                      Login
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/register"
                      className="transition duration-300 hover:text-red-500"
                    >
                      Sign Up
                    </Link>
                  </li>
                </>
              )}

            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Resources
            </h3>

            <ul className="space-y-3 text-zinc-400">

              <li className="cursor-pointer transition duration-300 hover:text-red-500">
                About
              </li>

              <li className="cursor-pointer transition duration-300 hover:text-red-500">
                Privacy Policy
              </li>

              <li className="cursor-pointer transition duration-300 hover:text-red-500">
                Terms & Conditions
              </li>

              <li className="cursor-pointer transition duration-300 hover:text-red-500">
                Help Center
              </li>

            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Connect
            </h3>

            <p className="mb-5 text-sm text-zinc-400">
              Have feedback or questions?
              We'd love to hear from you.
            </p>

            <div className="flex gap-4">

              <a
                href="#"
                className="rounded-full border border-zinc-700 p-3 transition duration-300 hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="#"
                className="rounded-full border border-zinc-700 p-3 transition duration-300 hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="mailto:support@cineva.com"
                className="rounded-full border border-zinc-700 p-3 transition duration-300 hover:border-red-500 hover:bg-red-600 hover:text-white"
              >
                <FaEnvelope size={18} />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-zinc-800"></div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 md:flex-row">

          <p>
            © {new Date().getFullYear()} CineVa. All rights reserved.
          </p>

          <p>
            Built for movie lovers • Powered by AI
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;