import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/features/auth/authApi";
import Frame from "@/assets/Frame 2610180 (2).svg";
import { Bell } from "lucide-react";
export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Header Section */}
      <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-slate-100 bg-white px-6 md:px-12 shadow-sm">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-col gap-1">
            <div className="h-2 w-full bg-[#8b5e3c]"></div>
            <div className="h-full w-2 bg-[#8b5e3c]"></div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">
              Promise
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
              Insurance Services
            </span>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer text-slate-600 hover:text-slate-900">
            <Bell size={24} />
            <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#8b5e3c]"></span>
          </div>
          <button className="hidden rounded-lg bg-[#6d71e6] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#5a5ed1] md:block">
            Sign In
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative flex flex-grow items-center justify-center overflow-hidden px-4 py-10">
        {/* Background Image Container */}
        <div className="absolute bg-bg-secondary inset-0 z-0 flex items-center justify-center pointer-events-none">
          <img
            src={Frame}
            alt="Background Illustration"
            className="w-full max-w-[1500px] h-auto opacity-50 transition-opacity duration-700"
          />
        </div>

        {/* Sign In Card */}
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/50 bg-white/80 backdrop-blur-xl p-10 shadow-2xl shadow-slate-200/50">
          {/* Header Section in Card */}
          <div className="mb-8 text-center">
            <h1 className="mb-2 text-2xl font-bold text-[#6366f1]">Sign In</h1>
            <p className="text-sm font-semibold text-slate-800">
              Enter your Email
            </p>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-slate-500"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-sm placeholder:text-slate-300 outline-none transition-all focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]"
              />
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium text-slate-500"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-sm placeholder:text-slate-300 outline-none transition-all focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]"
              />
            </div>

            {/* Remember Me & Forgot Password */}
            {/* <div className="flex items-center justify-between text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-slate-500">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#6366f1] focus:ring-[#6366f1]"
                />
                <span>Remember Me</span>
              </label>
              <button 
                type="button" 
                className="font-medium text-[#1e88e5] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {error && (
              <p className="text-center text-xs text-red-600" role="alert">
                {error}
              </p>
            )} */}

            {/* Sign In Button */}
            <div className="mt-2 flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="w-48 rounded-xl bg-[#6d71e6] px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-indigo-200 transition-all hover:bg-[#5a5ed1] active:scale-95 disabled:opacity-70"
              >
                {loading ? "Signing in..." : "SIGN IN"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
