import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineSearch,
} from "react-icons/hi";
import Logo from "../ui/Logo";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Movies", path: "/movies" },
  { name: "Recommendations", path: "/recommendations" },
  { name: "Favorites", path: "/favorites" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?query=${search}`);
      setSearch("");
    }
  }

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl"
          : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-medium transition ${isActive ? "text-red-500" : "text-zinc-300 hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          {isAuthenticated && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `font-medium transition ${isActive ? "text-red-500" : "text-zinc-300 hover:text-white"
                }`
              }
            >
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <form
            onSubmit={handleSearch}
            className="flex items-center"
          >

            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
      w-40
      rounded-lg
      bg-zinc-800
      px-3
      py-2
      text-sm
      text-white
      outline-none
    "
            />


            <button
              type="submit"
              className="ml-2 text-2xl text-zinc-300 transition hover:text-white"
            >
              <HiOutlineSearch />
            </button>


          </form>
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="font-medium text-zinc-300">{user?.name}</span>
              <button
                onClick={logout}
                className="rounded-xl bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-500"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-xl bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-500"
            >
              Login
            </Link>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-3xl text-white lg:hidden"
        >
          {mobileOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-zinc-950 lg:hidden">
          <div className="flex flex-col p-6">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-zinc-300 hover:text-white"
              >
                {item.name}
              </NavLink>
            ))}

            {isAuthenticated && (
              <NavLink
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-zinc-300 hover:text-white"
              >
                Dashboard
              </NavLink>
            )}

            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="mt-5 rounded-xl bg-red-600 py-3 text-center font-medium text-white"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="mt-5 rounded-xl bg-red-600 py-3 text-center font-medium text-white"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;