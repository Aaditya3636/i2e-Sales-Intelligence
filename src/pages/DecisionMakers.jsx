import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, UserCircle2, Briefcase, Award } from 'lucide-react';
import companiesData from '../data/companies.json';
import dmData from '../data/decision_makers.json';

export default function DecisionMakers() {
  const { id } = useParams();
  const company = companiesData.find(c => c.id === id);
  const decisionMakers = dmData.filter(d => d.companyId === id);

  if (!company) {
    return <div className="p-8 text-center text-slate-500">Company not found.</div>;
  }

  const getSeniorityColor = (level) => {
    switch (level) {
      case "C-Level": return "bg-purple-100 text-purple-700 border-purple-200";
      case "VP": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Director": return "bg-teal-100 text-teal-700 border-teal-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-2 mb-2">
        <Link to={`/lead/${id}`} className="text-sm font-medium text-slate-500 hover:text-brand-600 flex items-center gap-1 transition-colors">
          <ArrowLeft size={16} /> Back to Lead Details
        </Link>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
          <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 shadow-sm">
            <Users size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Decision Makers</h1>
            <p className="text-sm font-medium text-slate-500 mt-1">Identified contacts at {company.name}</p>
          </div>
        </div>

        {decisionMakers.length === 0 ? (
          <div className="text-center py-12 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <Users size={32} className="mx-auto text-slate-300 mb-3" />
            <h3 className="text-lg font-bold text-slate-700">No decision makers found</h3>
            <p className="text-sm text-slate-500 mt-1">Check back later or update your data sources.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {decisionMakers.map(dm => (
              <div key={dm.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-brand-200 transition-all group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    <UserCircle2 size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-700 transition-colors">{dm.name}</h3>
                    <div className="flex items-center gap-1.5 mt-1 text-sm font-medium text-slate-600">
                      <Briefcase size={14} className="text-slate-400" /> {dm.title}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border shadow-sm uppercase tracking-wide bg-white">
                      <Award size={12} className={getSeniorityColor(dm.seniorityLevel).split(' ')[1]} />
                      <span className={getSeniorityColor(dm.seniorityLevel).split(' ')[1]}>{dm.seniorityLevel}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
