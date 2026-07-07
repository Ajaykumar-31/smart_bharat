import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("citizen123@smartbharat.gov.in");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.data.success) {
        localStorage.setItem("token", response.data.data.token);
        localStorage.setItem("user", JSON.stringify({
          name: response.data.data.name,
          email: response.data.data.email
        }));
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-slate-50">
      {/* Left Column: Visual Banner (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-linear-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white relative overflow-hidden">
        {/* Decorative Grid SVG */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* Brand */}
        <div className="flex items-center gap-3 relative z-10">
          <span className="text-3xl">🇮🇳</span>
          <span className="text-xl font-bold tracking-wider">Smart Bharat</span>
        </div>

        {/* Hero message */}
        <div className="max-w-md relative z-10 space-y-6 my-auto">
          <h1 className="text-4xl font-extrabold leading-tight text-white tracking-tight text-left">
            Empowering Citizens, Improving Communities.
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed text-left">
            Access AI-powered civic assistance, report and track local infrastructure issues, and discover government welfare schemes tailored just for you.
          </p>

          {/* List of features */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3.5 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <span className="text-xl shrink-0">🤖</span>
              <div className="text-left">
                <h4 className="text-sm font-semibold">AI Civic Assistant</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Instant answers for government welfare & documentation</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <span className="text-xl shrink-0">📝</span>
              <div className="text-left">
                <h4 className="text-sm font-semibold">Issue Reporter</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Quickly lodge complaints about sanitation, roads, and power</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <span className="text-xl shrink-0">🏛</span>
              <div className="text-left">
                <h4 className="text-sm font-semibold">Scheme Recommendation</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Personalized recommendations for state & central schemes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-slate-500 relative z-10 text-left">
          © 2026 Ministry of Electronics & IT, Government of India.
        </div>
      </div>

      {/* Right Column: Login Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-slate-150 shadow-xs flex flex-col justify-center">
          
          {/* Header */}
          <div className="mb-8 text-center lg:text-left">
            <span className="inline-flex text-2xl lg:hidden mb-2">🇮🇳</span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Citizen Login</h2>
            <p className="text-sm text-slate-500 mt-2">Welcome back! Sign in to access civic services.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm text-left">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 text-left">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm transition-all"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 text-left">
                  Password
                </label>
                <a href="#forgot" className="text-xs text-indigo-600 font-semibold hover:underline">
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm transition-all"
                required
              />
            </div>

            <div className="flex items-center gap-2 py-1">
              <input
                type="checkbox"
                id="remember"
                defaultChecked
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-slate-500 font-medium select-none cursor-pointer">
                Remember my login on this device
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white font-semibold py-3.5 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/15 hover:shadow-indigo-600/25 active:scale-98 transition-all cursor-pointer text-sm disabled:opacity-70 flex justify-center items-center"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  "Sign In to Portal"
                )}
              </button>
            </div>
          </form>

          {/* Social / Helpline */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col items-center justify-between gap-4 sm:flex-row text-xs text-slate-500">
            <span>New user? <a href="#register" className="text-indigo-600 font-semibold hover:underline">Create account</a></span>
            <a href="#help" className="flex items-center gap-1 font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              💬 Citizens Helpdesk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}