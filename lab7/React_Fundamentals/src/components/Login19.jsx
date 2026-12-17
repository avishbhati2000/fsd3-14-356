const Login19 = () => {
  const handleLogin = (formData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    console.log(username, password);
  };

  return (
    
      <form
        action={handleLogin} >
            <input
              id="username"
              type="text"
              name="username"
              required
              placeholder="Enter username"
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15"
            />
            <input
              id="password"
              type="password"
              name="password"
              required
              placeholder="Enter password"
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15"
            />

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-indigo-500 px-4 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 active:scale-[0.99]"
          > Login </button>
       

        <p className="mt-6 text-center text-sm text-slate-400">
          React 19 Login
        </p>
      </form>
  )}

export default Login19