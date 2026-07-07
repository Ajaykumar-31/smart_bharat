import { useState } from "react";

export default function ComplaintCard({
  id,
  category,
  description,
  status,
  date,
  location = "Sector 4, Dwarka, New Delhi",
}) {
  const [expanded, setExpanded] = useState(false);

  const statusColors = {
    "Resolved": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "In Progress": "bg-amber-50 text-amber-700 border-amber-200",
    "Pending": "bg-rose-50 text-rose-700 border-rose-200"
  };

  const timelineSteps = [
    { label: "Submitted", desc: "Complaint registered successfully", completed: true },
    { label: "Assigned", desc: "Assigned to department officer", completed: status !== "Pending" },
    { label: "In Progress", desc: "Officer is investigating the issue", completed: status === "In Progress" || status === "Resolved" },
    { label: "Resolved", desc: "Issue resolved and verified", completed: status === "Resolved" }
  ];

  return (
    <div className="group border border-slate-200 bg-white rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Header Info */}
      <div className="p-5 sm:p-6 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            ID: #{id}
          </span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[status] || "bg-slate-50 text-slate-700 border-slate-200"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${
              status === "Resolved" ? "bg-emerald-500" : status === "In Progress" ? "bg-amber-500" : "bg-rose-500"
            }`}></span>
            {status}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors text-left">
          {category}
        </h3>

        <p className="text-sm text-slate-600 line-clamp-2 mb-4 text-left">
          {description}
        </p>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1 text-indigo-600 font-semibold group-hover:underline">
            <span>{expanded ? "Hide Details" : "View Timeline"}</span>
            <svg className={`h-3.5 w-3.5 transform transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Expanded Details / Timeline */}
      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-5 sm:p-6 transition-all">
          <div className="mb-4 text-left">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Location</p>
            <p className="text-sm text-slate-700 font-medium">{location}</p>
          </div>
          
          <div className="text-left">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-4">Complaint Lifecycle</p>
            <div className="relative border-l-2 border-slate-200 ml-2.5 pl-6 space-y-6">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <span className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-slate-50 ${
                    step.completed ? "bg-indigo-600 text-white" : "bg-slate-200"
                  }`}>
                    {step.completed && (
                      <svg className="h-1.5 w-1.5" fill="currentColor" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="4" />
                      </svg>
                    )}
                  </span>
                  
                  <div>
                    <h4 className={`text-sm font-semibold ${step.completed ? "text-slate-900" : "text-slate-400"}`}>
                      {step.label}
                    </h4>
                    <p className={`text-xs ${step.completed ? "text-slate-600" : "text-slate-400"} mt-0.5`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}