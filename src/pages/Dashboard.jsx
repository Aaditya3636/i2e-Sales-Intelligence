import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, ChevronRight, Building2, TrendingUp, Cpu } from 'lucide-react';
import companiesData from '../data/companies.json';
import dmData from '../data/decision_makers.json';
import { calculateFinalLeadScore } from '../utils/scoring';

export default function Dashboard() {
  const [filterIndustry, setFilterIndustry] = useState("All");
  const [sortOrder, setSortOrder] = useState("score_desc");

  const industries = ["All", ...new Set(companiesData.map(c => c.industry))];

  const processedData = useMemo(() => {
    return companiesData.map(c => {
      const dms = dmData.filter(d => d.companyId === c.id);
      const scoreObj = calculateFinalLeadScore(c, dms);
      return { ...c, ...scoreObj };
    });
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...processedData];
    
    if (filterIndustry !== "All") {
      result = result.filter(c => c.industry === filterIndustry);
    }
    
    result.sort((a, b) => {
      if (sortOrder === "score_desc") return b.finalLeadScore - a.finalLeadScore;
      if (sortOrder === "score_asc") return a.finalLeadScore - b.finalLeadScore;
      if (sortOrder === "name_asc") return a.name.localeCompare(b.name);
      if (sortOrder === "name_desc") return b.name.localeCompare(a.name);
      return 0;
    });
    
    return result;
  }, [processedData, filterIndustry, sortOrder]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Verified": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Under Verification": return "bg-amber-100 text-amber-800 border-amber-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Lead Dashboard</h1>
          <p className="text-slate-500 mt-1">Review and manage prioritized accounts for sales outreach.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-white pl-3 text-slate-500 rounded-lg border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-brand-500">
            <SlidersHorizontal size={16} />
            <select 
              className="bg-transparent border-none text-sm font-medium outline-none text-slate-700 py-2.5 pr-4 rounded-r-lg"
              value={filterIndustry}
              onChange={(e) => setFilterIndustry(e.target.value)}
            >
              {industries.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>
          <select 
            className="bg-white px-3 py-2.5 rounded-lg border border-slate-200 shadow-sm text-sm font-medium outline-none text-slate-700 focus:ring-2 focus:ring-brand-500"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="score_desc">Score: High to Low</option>
            <option value="score_asc">Score: Low to High</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-5 border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="col-span-5 sm:col-span-4">Company</div>
          <div className="col-span-3 hidden sm:block">Industry & Tech</div>
          <div className="col-span-4 sm:col-span-2">Status</div>
          <div className="col-span-2 text-right">Score</div>
          <div className="col-span-1 text-center"></div>
        </div>
        <div className="divide-y divide-slate-100">
          {filteredAndSorted.map(company => (
            <Link 
              to={`/lead/${company.id}`} 
              key={company.id}
              className="grid grid-cols-12 gap-4 p-5 items-center hover:bg-brand-50/40 transition-colors group"
            >
              <div className="col-span-5 sm:col-span-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-50 to-indigo-50 flex items-center justify-center text-brand-600 border border-brand-100/50 shadow-sm group-hover:scale-105 transition-transform">
                  <Building2 size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors text-base">{company.name}</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">{company.size} employees</div>
                </div>
              </div>
              <div className="col-span-3 hidden sm:flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-700">{company.industry}</span>
                <div className="flex gap-1.5 flex-wrap">
                  {company.techStack?.slice(0, 2).map(tech => (
                    <span key={tech} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded flex items-center gap-1">
                      <Cpu size={10} /> {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="col-span-4 sm:col-span-2">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(company.status)}`}>
                  {company.status}
                </span>
              </div>
              <div className="col-span-2 text-right">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full font-bold text-sm bg-gradient-to-br from-indigo-50 to-brand-50 text-indigo-700 ring-4 ring-white shadow-sm border border-indigo-100 group-hover:from-indigo-100 group-hover:to-brand-100 transition-colors">
                  {company.finalLeadScore}
                </div>
              </div>
              <div className="col-span-1 flex justify-center text-slate-300 group-hover:text-brand-500 transition-colors">
                <ChevronRight size={24} />
              </div>
            </Link>
          ))}
          {filteredAndSorted.length === 0 && (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 text-slate-400 mb-4">
                <Building2 size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No companies found</h3>
              <p className="text-slate-500 mt-1 max-w-sm mx-auto">Try adjusting your filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
