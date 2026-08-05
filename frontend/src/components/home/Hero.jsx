import { Link } from "react-router-dom";
import {
  HiOutlineSearch,
  HiOutlineSparkles,
} from "react-icons/hi";

const posters = [
  "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  "https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
  "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
  "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-zinc-950 pt-28 pb-20">
      {/* Background */}

      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-red-600/20 blur-[180px]" />

      <div className="absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-pink-600/20 blur-[180px]" />

      <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/5 blur-[220px]" />

      <div className="mx-auto grid max-w-[1400px] items-center gap-20 px-6 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          {/* Badge */}

          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400 backdrop-blur-xl">
            <HiOutlineSparkles />
            Discover • Watch • Enjoy
          </span>

          {/* Heading */}

          <h1 className="mt-8 text-5xl font-black leading-[1.05] text-white md:text-7xl">
            Discover Your
            <br />

            Next{" "}

            <span className="bg-gradient-to-r from-red-500 via-pink-500 to-red-400 bg-clip-text text-transparent">
              Favorite
            </span>

            <br />

            Movie
          </h1>

          {/* Description */}

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            Explore thousands of blockbuster hits, timeless classics,
            and hidden gems. Discover movies you'll love in seconds
            and build your perfect watchlist.
          </p>

          {/* Search */}

          <div className="mt-10 flex h-16 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl">

            <input
              type="text"
              placeholder="Search movies..."
              className="flex-1 bg-transparent px-6 text-white outline-none placeholder:text-zinc-500"
            />

            <button
              className="
              flex
              w-16
              items-center
              justify-center
              bg-red-600
              text-2xl
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:bg-red-500
            "
            >
              <HiOutlineSearch />
            </button>

          </div>

          {/* Buttons */}

          <div className="mt-8 flex flex-wrap gap-5">

            <Link
              to="/movies"
              className="
              rounded-2xl
              bg-red-600
              px-8
              py-4
              font-semibold
              text-white
              shadow-lg
              shadow-red-600/30
              transition-all
              duration-300
              hover:-translate-y-1
              hover:scale-105
              hover:bg-red-500
            "
            >
              Browse Movies
            </Link>

            <Link
              to="/recommendations"
              className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-8
              py-4
              font-semibold
              text-white
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:scale-105
              hover:border-red-500
            "
            >
              Get Recommendations
            </Link>

          </div>

        </div>

        {/* RIGHT */}

        <div className="grid grid-cols-2 gap-6">

          {posters.map((poster, index) => (

            <div
              key={index}
              className={`
                group
                relative
                overflow-hidden
                rounded-3xl
                shadow-2xl
                transition-all
                duration-500
                hover:-translate-y-4
                hover:scale-105
                hover:shadow-red-500/30
                ${index % 2 === 0 ? "mt-8" : ""}
              `}
            >

              <img
                src={poster}
                alt="Movie Poster"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Hero;