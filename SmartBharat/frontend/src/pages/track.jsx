import { useState, useEffect } from "react";
import ComplaintCard from "../components/componentcard";
import api from "../api";

export default function Track() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await api.get("/complaints");
        if (response.data.success) {
          setComplaints(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch complaints", error);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const filteredComplaints = complaints.filter((c) => {
    const searchString = `${c.id} ${c.category} ${c.description} ${c.title}`.toLowerCase();
    const matchesSearch = searchString.includes(search.toLowerCase());
    
    const matchesFilter = filterStatus === "All" || c.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const statuses = ["All", "Pending", "In Progress", "Resolved"];

  return (
    <div className="space-y-6 text-left">
      {/* Search & Filter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search by ID, Category, or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm"
          />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1 overflow-x-auto bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/50 self-start md:self-auto">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer transition-all ${
                filterStatus === s
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Complaints */}
      {loading ? (
        <div className="flex justify-center p-12">
          <span className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></span>
        </div>
      ) : filteredComplaints.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredComplaints.map((c) => (
            <ComplaintCard
              key={c.id}
              id={String(c.id)}
              category={c.category}
              description={c.description}
              status={c.status}
              date={new Date(c.createdAt || c.date).toLocaleDateString()}
              location={c.location}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-3xl text-center shadow-xs">
          <span className="text-4xl mb-3">🔍</span>
          <h4 className="font-bold text-slate-800">No Complaints Found</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
            No complaints matching "{search}" or status "{filterStatus}" were found in this area.
          </p>
        </div>
      )}
    </div>
  );
}