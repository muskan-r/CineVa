import { Link } from "react-router-dom";
import {
  FaBolt,
  FaLaugh,
  FaGhost,
  FaHeart,
  FaRocket,
  FaUserSecret,
  FaDragon,
  FaMask,
} from "react-icons/fa";

const genres = [
  {
    name: "Action",
    icon: <FaBolt />,
    color: "from-red-600 to-red-500",
  },
  {
    name: "Comedy",
    icon: <FaLaugh />,
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Horror",
    icon: <FaGhost />,
    color: "from-purple-600 to-purple-500",
  },
  {
    name: "Romance",
    icon: <FaHeart />,
    color: "from-pink-600 to-pink-500",
  },
  {
    name: "Sci-Fi",
    icon: <FaRocket />,
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Thriller",
    icon: <FaUserSecret />,
    color: "from-zinc-700 to-zinc-600",
  },
  {
    name: "Fantasy",
    icon: <FaDragon />,
    color: "from-green-600 to-emerald-500",
  },
  {
    name: "Mystery",
    icon: <FaMask />,
    color: "from-indigo-600 to-violet-500",
  },
];

const Genres = () => {
  return (
    <section className="bg-zinc-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white">
            Browse by Genre
          </h2>

          <p className="mt-4 text-zinc-400">
            Choose your favorite genre and discover amazing movies.
          </p>
        </div>

        {/* Genre Grid */}

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {genres.map((genre) => (
            <Link
              key={genre.name}
              to={`/movies?genre=${genre.name}`}
              className={`
                group
                rounded-3xl
                bg-gradient-to-r
                ${genre.color}
                p-[1px]
                transition-all
                duration-300
                hover:scale-105
              `}
            >
              <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-zinc-900 px-6 py-10 transition duration-300 group-hover:bg-transparent">
                <div className="mb-4 text-5xl text-white">
                  {genre.icon}
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {genre.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Genres;