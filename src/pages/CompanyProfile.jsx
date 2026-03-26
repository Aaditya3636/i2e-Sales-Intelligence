import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, Cpu, Handshake, TrendingUp } from 'lucide-react';
import companiesData from '../data/companies.json';
import signalsData from '../data/signals.json';

export default function CompanyProfile() {
  const { id } = useParams();
  const company = companiesData.find(c => c.id === id);
  const signals = signalsData.find(s => s.companyId === id);

  if (!company) {
    return <div className="p-8 text-center text-slate-500">Company not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-2 mb-2">
        <Link to={`/lead/${id}`} className="text-sm font-medium text-slate-500 hover:text-brand-600 flex items-center gap-1 transition-colors">
          <ArrowLeft size={16} /> Back to Lead Details
        </Link>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-700 relative">
          <div className="absolute -bottom-10 left-8">
            <div className="w-20 h-20 bg-white rounded-2xl shadow-md border-4 border-white flex items-center justify-center text-brand-600">
              <Building2 size={32} />
            </div>
          </div>
        </div>
        <div className="pt-14 p-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">{company.name}</h1>
              <p className="text-slate-500 font-medium mt-1">{company.industry} • {company.size} employees</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2"><TrendingUp size={16} /> Business Overview</h3>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-slate-500">Hiring Trend</span>
                    <span className="text-sm font-bold text-slate-900 capitalize">{company.hiringTrend}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-slate-500">Sentiment</span>
                    <span className="text-sm font-bold text-slate-900 capitalize">{company.sentiment}</span>
                  </div>
                  {signals && (
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-slate-500">Funding</span>
                      <span className="text-sm font-bold text-slate-900">{signals.funding}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Cpu size={16} /> Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {company.techStack?.map(tech => (
                    <span key={tech} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold border border-indigo-100/50 shadow-sm">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Handshake size={16} /> i2e Service Fit</h3>
              <div className="bg-white border text-brand-700 border-brand-100 bg-brand-50/30 rounded-xl p-5">
                <div className="flex flex-wrap gap-2 mb-4">
                  {company.i2eServiceFitFlags?.map(flag => (
                    <span key={flag} className="px-3 py-1 bg-white text-brand-700 rounded-full text-xs font-bold border border-brand-200/50 shadow-sm flex items-center gap-1.5">
                      <CheckCircleIcon /> {flag}
                    </span>
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-600 leading-relaxed border-t border-brand-100/50 pt-4 mt-2">
                  Based on the technology footprint and hiring signals, {company.name} is a strong candidate for these target i2e offerings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckCircleIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  );
}
