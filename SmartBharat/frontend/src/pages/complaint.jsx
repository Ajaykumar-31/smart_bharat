import { useState } from "react";
import api from "../api";

export default function Complaint() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [ticketId, setTicketId] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    location: "",
    file: null
  });

  const categories = [
    "Garbage & Sanitation",
    "Roads & PWD",
    "Water Supply & Leakage",
    "Electricity & Street Lights",
    "Stray Animals",
    "Others"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.category || !formData.title || !formData.description) return;

    setSubmitting(true);
    setError(null);
    try {
      const response = await api.post("/complaints", {
        category: formData.category,
        title: formData.title,
        description: formData.description,
        location: formData.location
      });
      if (response.data.success) {
        setTicketId(response.data.data.id);
        setSuccess(true);
        // Reset form
        setFormData({
          category: "",
          title: "",
          description: "",
          location: "",
          file: null
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit complaint.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-left">
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-5 flex items-start gap-3 shadow-xs">
          <span className="text-xl shrink-0">🎉</span>
          <div>
            <h4 className="font-bold text-sm">Complaint Submitted Successfully!</h4>
            <p className="text-xs text-emerald-600 mt-1">
              Your ticket has been recorded with ticket ID <strong>#{ticketId}</strong>. The sanitation/public works officer will review the report in 24 hours.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="text-xs font-semibold text-emerald-700 hover:underline mt-2.5 cursor-pointer block"
            >
              Lodge another complaint
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4 flex items-start gap-3 shadow-xs">
          <span className="text-xl shrink-0">⚠️</span>
          <div>
            <h4 className="font-bold text-sm">Submission Failed</h4>
            <p className="text-xs text-red-600 mt-1">{error}</p>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">Report a New Issue</h3>
          <p className="text-xs text-slate-500 mt-1">Lodge civic problems to initiate automated department tracking.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Department Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm bg-white"
                required
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Issue Summary (Title)
              </label>
              <input
                type="text"
                placeholder="e.g., Pothole on Sector 4 road"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Detailed Description
            </label>
            <textarea
              rows="4"
              placeholder="Describe the complaint in detail (landmarks, length of issue, frequency)..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Location / Address
            </label>
            <input
              type="text"
              placeholder="e.g., Opp. Metro Station Gate 2, Sector 4, Dwarka"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm"
              required
            />
          </div>

          {/* Styled Drag & Drop File Zone */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Attach Photo / Video
            </label>
            <div className="relative border-2 border-dashed border-slate-250 bg-slate-50/30 rounded-2xl p-6 hover:bg-slate-50 transition-colors text-center cursor-pointer">
              <input
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })}
              />
              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl">📸</span>
                <div>
                  <p className="text-xs font-bold text-slate-700">
                    {formData.file ? formData.file.name : "Click to select a file"}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">PNG, JPG or MP4 up to 10MB</p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-emerald-600 text-white font-semibold py-3.5 rounded-2xl hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 active:scale-98 transition-all cursor-pointer text-sm"
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Registering Ticket...
              </>
            ) : (
              "Lodge Official Complaint"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}