import {
  FaBrain,
  FaFilm,
  FaStar,
  FaMagic,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBrain />,
    title: "Personalized Picks",
    description: "Personalized recommendations based on your taste.",
  },
  {
    icon: <FaFilm />,
    title: "1000+ Movies",
    description: "Discover classics, trending and hidden gems.",
  },
  {
    icon: <FaStar />,
    title: "Smart Ratings",
    description: "Find the highest rated movies instantly.",
  },
];

const AuthIllustration = () => {
  return (
    <div className="hidden h-full flex-col justify-between lg:flex">
      {/* Top Content */}

      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-400">
          <FaMagic />
          Explore trending blockbusters, timeless classics,
          and hidden gems. Find your next favorite movie with
          a personalized experience designed just for you.
        </div>

        <h1 className="max-w-xl text-5xl font-extrabold leading-tight text-white">
          Discover Movies
          <br />
          You'll
          <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            {" "}
            Love.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-400">
          Explore thousands of movies and discover your next
          favorite film in seconds.
        </p>
      </div>

      {/* Feature Cards */}

      <div className="mt-16 grid gap-5">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-red-500/30 hover:bg-white/10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-500/30">
              {feature.icon}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">
                {feature.title}
              </h3>

              <p className="mt-1 text-sm leading-6 text-zinc-400">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuthIllustration;