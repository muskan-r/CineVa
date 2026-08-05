const AuthCard = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 md:p-10">
      {/* Animated Gradient Border */}

      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-red-500/10 via-transparent to-purple-500/10" />

      {/* Top Glow */}

      <div className="absolute -top-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-red-500/20 blur-3xl" />

      {/* Content */}

      <div className="relative z-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              {subtitle}
            </p>
          )}
        </div>

        {children}
      </div>
    </div>
  );
};

export default AuthCard;