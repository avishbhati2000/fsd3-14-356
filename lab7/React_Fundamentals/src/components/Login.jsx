
import { useState } from "react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(username, password);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-purple-700 via-fuchsia-500 to-orange-400 p-5">

      {/* Decorative Background Shapes */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-yellow-300 opacity-70 blur-2xl" />
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-pink-400 opacity-80 blur-2xl" />
      <div className="absolute right-1/4 top-10 h-24 w-24 rounded-full bg-cyan-300 opacity-60 blur-xl" />

      {/* Login Card */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md space-y-6 rounded-[2rem] border border-white/60 bg-white/90 p-9 shadow-2xl backdrop-blur-xl"
      >

        {/* Header */}
        <div className="text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 rotate-3 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-3xl font-black text-white shadow-lg transition hover:rotate-12">
            ✦
          </div>

          <h1 className="font-serif text-4xl font-black tracking-tight text-gray-900">
            Hello,
            <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              Welcome Back!
            </span>
          </h1>

          <p className="mt-3 text-sm font-medium tracking-wide text-gray-500">
            Your next adventure starts here.
          </p>
        </div>

        {/* Username */}
        <div className="space-y-2">
          <label className="ml-1 text-sm font-bold text-purple-800">
            ✨ Username
          </label>

          <input
            type="text"
            value={username}
            placeholder="What's your name?"
            required
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border-2 border-purple-100 bg-purple-50 px-5 py-3.5 text-gray-800 outline-none transition duration-300 placeholder:text-purple-300 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="ml-1 text-sm font-bold text-pink-700">
            🔐 Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              placeholder="Enter your password"
              required
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border-2 border-pink-100 bg-pink-50 px-5 py-3.5 pr-20 text-gray-800 outline-none transition duration-300 placeholder:text-pink-300 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-pink-600 hover:text-purple-700"
            >
              {showPassword ? "HIDE" : "SHOW"}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end">
          <a
            href="#"
            className="text-sm font-semibold text-purple-600 transition hover:text-pink-600"
          >
            Forgot Password?
          </a>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 py-4 text-lg font-black tracking-wide text-white shadow-lg shadow-pink-300/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-400/50 active:translate-y-0 active:scale-95"
        >
          LET'S GO! →
        </button>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500">
            New around here?
            <a
              href="#"
              className="ml-1 font-extrabold text-purple-600 hover:text-pink-600"
            >
              Create an account
            </a>
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 pt-1 text-xs font-semibold tracking-widest text-gray-400">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
          MADE WITH CREATIVITY
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
        </div>

      </form>
    </div>
  );
};

export default Login;
