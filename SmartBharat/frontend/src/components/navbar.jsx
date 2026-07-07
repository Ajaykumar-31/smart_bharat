import { useLocation } from "react-router-dom";

export default function Navbar({ setSidebarOpen }) {
  const location = useLocation();

  // Get current page title dynamically based on path
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/dashboard":
        return "Citizen Dashboard";
      case "/chat":
        return "AI Civic Assistant";
      case "/complaint":
        return "Report a Complaint";
      case "/track":
        return "Track Your Complaints";
      case "/schemes":
        return "Government Schemes Portal";
      default:
        return "Smart Bharat";
    }
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/85 px-6 backdrop-blur-md">
      {/* Left: Sidebar toggle & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden focus:outline-none transition-colors"
          aria-label="Toggle Sidebar"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0 p-0 text-left leading-tight">
            {getPageTitle()}
          </h2>
        </div>
      </div>

      {/* Right: Notifications & User Profile */}
      <div className="flex items-center gap-4">
        {/* Notifications Icon */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer">
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-white"></span>
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200"></div>

        {/* User Card */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right md:block">
            <p className="text-sm font-semibold text-slate-900 leading-none">Ajay Kumar</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium tracking-wide uppercase">Citizen</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-tr from-orange-500 to-emerald-600 text-white font-bold shadow-xs select-none">
            AK
          </div>
        </div>
      </div>
    </header>
  );
}