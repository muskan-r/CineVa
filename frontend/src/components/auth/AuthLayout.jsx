import AuthIllustration from "./AuthIllustration";

const AuthLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950">
      {/* Background */}

      <div className="absolute inset-0 hero-gradient" />

      {/* Glow Effects */}

      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />

      <div className="absolute right-0 top-1/3 h-[450px] w-[450px] rounded-full bg-purple-700/20 blur-[180px]" />

      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-red-500/10 blur-[120px]" />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main Container */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-12 lg:px-10">
        {/* Left */}

        <div className="hidden w-1/2 pr-20 lg:flex">
          <AuthIllustration />
        </div>

        {/* Right */}

        <div className="flex w-full justify-center lg:w-1/2">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;