import { Link } from "react-router-dom";

export default function Dashboard() {
  const stats = [
    { label: "Active Complaints", value: "2", color: "text-amber-600 bg-amber-50 border-amber-200", icon: "📝" },
    { label: "Resolved Complaints", value: "8", color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: "✅" },
    { label: "Eligible Schemes", value: "5", color: "text-indigo-600 bg-indigo-50 border-indigo-200", icon: "🏛" },
    { label: "AI Consultation", value: "Active", color: "text-slate-600 bg-slate-100 border-slate-200", icon: "🤖" }
  ];

  const quickLinks = [
    {
      to: "/chat",
      title: "AI Civic Assistant",
      desc: "Ask questions, get information on eligibility, documentation, and civic guidelines instantly.",
      icon: "🤖",
      color: "from-blue-500 to-indigo-600",
      accent: "text-indigo-600"
    },
    {
      to: "/complaint",
      title: "File a Complaint",
      desc: "Submit details about water, roads, waste management, or power issues in your sector.",
      icon: "📝",
      color: "from-amber-500 to-orange-600",
      accent: "text-orange-600"
    },
    {
      to: "/track",
      title: "Track Status",
      desc: "Monitor status logs, officer assignments, and timeline resolution progress of complaints.",
      icon: "📍",
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-600"
    },
    {
      to: "/schemes",
      title: "Explore Schemes",
      desc: "Find central and state welfare programs suited for your demographic and occupation.",
      icon: "🏛",
      color: "from-purple-500 to-pink-600",
      accent: "text-pink-600"
    }
  ];

  const activities = [
    { title: "Complaint #108 resolved", type: "success", desc: "Streetlight in Sector 4 repaired successfully.", time: "2 hours ago" },
    { title: "New Scheme Launched", type: "info", desc: "PM Solar Muft Bijli Yojna available for application.", time: "1 day ago" },
    { title: "Complaint #109 assigned", type: "warning", desc: "Pothole report near Main Market assigned to PWD.", time: "2 days ago" }
  ];

  return (
    <div className="space-y-8 text-left">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl bg-linear-to-r from-indigo-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white overflow-hidden shadow-sm">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-4 backdrop-blur-md">
            Citizen Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 leading-tight">
            Namaste, Ajay Kumar
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Welcome to the Smart Bharat administrative services hub. Access instant public utilities, file official reports, and research schemes seamlessly.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className={`p-4 border rounded-2xl bg-white shadow-xs flex items-center justify-between gap-4 border-slate-200`}>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{stat.value}</h3>
            </div>
            <span className="text-3xl">{stat.icon}</span>
          </div>
        ))}
      </div>

      {/* Bottom Layout - Services & News */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Services Grid */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">Available Public Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                to={link.to}
                className="group p-5 bg-white border border-slate-200 rounded-2xl hover:border-indigo-200 hover:shadow-md transition-all duration-200 text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">{link.icon}</span>
                    <span className="text-slate-400 group-hover:text-indigo-600 transition-colors">
                      <svg className="h-5 w-5 transform -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                    {link.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {link.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Notices & Activities Feed */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Activity Feed</h3>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5 shadow-xs">
            {activities.map((act, idx) => (
              <div key={idx} className="flex gap-3 text-left">
                <span className="text-xl shrink-0 mt-0.5">
                  {act.type === "success" ? "🟢" : act.type === "warning" ? "🟠" : "🔵"}
                </span>
                <div className="space-y-1">
                  <h5 className="text-xs font-bold text-slate-900 leading-tight">{act.title}</h5>
                  <p className="text-[11px] text-slate-500 leading-normal">{act.desc}</p>
                  <span className="text-[9px] text-slate-400 font-semibold block">{act.time}</span>
                </div>
              </div>
            ))}
            <div className="pt-2 border-t border-slate-100">
              <a href="#activities" className="text-xs text-indigo-600 font-semibold hover:underline block text-center">
                View All Activity Logs
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}