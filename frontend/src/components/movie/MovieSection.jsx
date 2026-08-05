import MovieCard from "./MovieCard";

const MovieSection = ({
  title,
  subtitle,
  movies,
  showViewAll = true,
}) => {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}

        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-4xl font-bold text-white">
              {title}
            </h2>

            <p className="mt-3 text-zinc-400">
              {subtitle}
            </p>
          </div>

          {showViewAll && (
            <button
              className="
                rounded-xl
                border
                border-red-500
                px-5
                py-2
                text-red-500
                transition
                hover:bg-red-600
                hover:text-white
              "
            >
              View All
            </button>
          )}
        </div>

        {/* Movies */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.movieId}
              movie={movie}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieSection;