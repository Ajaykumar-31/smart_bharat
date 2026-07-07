import { useState } from "react";
import api from "../api";

export default function Schemes() {
  const [occupation, setOccupation] = useState("");
  const [age, setAge] = useState("");
  const [income, setIncome] = useState("");
  const [state, setState] = useState("");
  const [recommended, setRecommended] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRecommend = async (e) => {
    e.preventDefault();
    setSearched(true);
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/schemes", {
        age: Number(age),
        occupation,
        income: Number(income),
        state
      });
      if (response.data.success) {
        setRecommended(response.data.data);
      }
    } catch (err) {
      setError("Failed to fetch schemes. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const occupationsList = ["Farmer", "Student", "Salaried", "Self-Employed / Vendor", "Unemployed"];
  const statesList = ["Delhi", "Maharashtra", "Uttar Pradesh", "Karnataka", "Tamil Nadu", "Gujarat"];

  return (
    <div className="space-y-8 text-left">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Recommendation Query Form */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight font-sans">Find Welfare Schemes</h3>
            <p className="text-xs text-slate-500 mt-1">Submit your profile details to locate benefits you qualify for.</p>
          </div>

          <form onSubmit={handleRecommend} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Occupation</label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm bg-white"
                required
              >
                <option value="">Select Occupation</option>
                {occupationsList.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Age (in years)</label>
              <input
                type="number"
                placeholder="e.g., 28"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm"
                required
                min="1"
                max="120"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Annual Family Income (₹)</label>
              <input
                type="number"
                placeholder="e.g., 240000"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">State of Residence</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-sm bg-white"
                required
              >
                <option value="">Select State</option>
                {statesList.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-semibold py-3.5 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all cursor-pointer text-sm"
            >
              Analyze Eligibility
            </button>
          </form>
        </div>

        {/* Recommendations Output */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recommended Programs</h3>
          
          {loading ? (
            <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-3xl text-center shadow-xs">
              <span className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></span>
              <p className="text-xs text-slate-500">Our AI is analyzing thousands of schemes for you...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center p-12 bg-red-50 border border-red-200 rounded-3xl text-center shadow-xs">
              <span className="text-4xl mb-3">⚠️</span>
              <h4 className="font-bold text-red-800">Error</h4>
              <p className="text-xs text-red-600 mt-1 max-w-xs leading-normal">{error}</p>
            </div>
          ) : !searched ? (
            <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-3xl text-center shadow-xs">
              <span className="text-4xl mb-3">🏛</span>
              <h4 className="font-bold text-slate-800">Identify Your Welfare Matches</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
                Enter your demographic and economic info on the left to view qualifying welfare benefits and direct application processes.
              </p>
            </div>
          ) : recommended.length > 0 ? (
            <div className="space-y-4">
              {recommended.map((scheme, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row justify-between gap-6 hover:shadow-md transition-shadow">
                  <div className="space-y-4 text-left flex-1">
                    <div>
                      <span className="text-[10px] text-indigo-600 bg-indigo-50 border border-indigo-100 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {scheme.ministry || "Government of India"}
                      </span>
                      <h4 className="text-lg font-extrabold text-slate-900 mt-2">{scheme.schemeName || scheme.name}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1">{scheme.desc || scheme.howToApply}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Financial Benefit</p>
                        <p className="text-xs font-bold text-slate-800 mt-0.5">{scheme.benefits || scheme.benefit}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Primary Criteria</p>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">{scheme.eligibility}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex md:flex-col justify-end items-stretch md:w-40 shrink-0 gap-2 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                    <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2.5 px-4 rounded-xl shadow-xs transition-colors cursor-pointer text-center">
                      Apply Online
                    </button>
                    <button className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors cursor-pointer text-center">
                      View Documents
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-3xl text-center shadow-xs">
              <span className="text-4xl mb-3">⚠️</span>
              <h4 className="font-bold text-slate-800">No Direct Schemes Found</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
                We couldn't match any schemes immediately based on the income/occupation values entered. Try lowering income limits or searching broad keywords.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}