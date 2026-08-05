import {
  FaFilm,
  FaHeart,
  FaSearch,
  FaStar,
} from "react-icons/fa";

const features = [
  {
    icon: <FaFilm />,
    title: "Huge Movie Collection",
    description:
      "Browse thousands of movies across every genre, from timeless classics to the latest releases.",
  },
  {
    icon: <FaSearch />,
    title: "Smart Discovery",
    description:
      "Search quickly and discover movies that match your interests and preferences.",
  },
  {
    icon: <FaHeart />,
    title: "Save Favorites",
    description:
      "Create your own watchlist and keep track of movies you love.",
  },
  {
    icon: <FaStar />,
    title: "Highly Rated Movies",
    description:
      "Explore top-rated movies loved by audiences around the world.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-white">
            Why Choose ReelRadar?
          </h2>

          <p className="mt-4 text-lg text-zinc-400">
            Everything you need to discover your next favorite movie.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-white/10 bg-zinc-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-500/20"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600 text-2xl text-white transition duration-300 group-hover:scale-110">
                {feature.icon}
              </div>

              <h3 className="mb-4 text-xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="leading-7 text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;