import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, Users, Activity, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';
import companiesData from '../data/companies.json';
import dmData from '../data/decision_makers.json';
import signalsData from '../data/signals.json';
import { calculateFinalLeadScore, generateStaticJustification } from '../utils/scoring';

export default function LeadDetails() {
  const { id } = useParams();
  
  const company = companiesData.find(c => c.id === id);
  const decisionMakers = useMemo(() => dmData.filter(d => d.companyId === id), [id]);
  const signals = useMemo(() => signalsData.find(s => s.companyId === id), [id]);
  
  const [localStatus, setLocalStatus] = useState(company?.status || "To Be Verified");
  
  const scoreObj = useMemo(() => {
    if (!company) return null;
    return calculateFinalLeadScore(company, decisionMakers);
  }, [company, decisionMakers]);

  const justification = useMemo(() => {
    if (!company) return "";
    return generateStaticJustification(company);
  }, [company]);

  if (!company) {
    return <div className="p-8 text-center text-slate-500">Company not found.</div>;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Verified": return "bg-emerald-50 text-emerald-700 border-emerald-200 outline-emerald-500";
      case "Under Verification": return "bg-amber-50 text-amber-700 border-amber-200 outline-amber-500";
      default: return "bg-slate-50 text-slate-700 border-slate-200 outline-slate-500";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-2">
        <Link to="/" className="text-sm font-medium text-slate-500 hover:text-brand-600 flex items-center gap-1 transition-colors">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-50 to-indigo-50 flex items-center justify-center text-brand-600 border border-brand-100/50 shadow-sm flex-shrink-0">
            <Building2 size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{company.name}</h1>
            <div className="flex items-center gap-3 mt-2 text-sm text-slate-600 font-medium">
              <span className="flex items-center gap-1.5"><Building2 size={16} className="text-slate-400" /> {company.industry}</span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5"><Users size={16} className="text-slate-400" /> {company.size}</span>
            </div>
            <div className="flex gap-3 mt-4">
              <Link to={`/company/${id}`} className="text-sm font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 px-4 py-1.5 rounded-lg transition-colors">View Profile</Link>
              <Link to={`/decisions/${id}`} className="text-sm font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-1.5 rounded-lg transition-colors">Decision Makers ({decisionMakers.length})</Link>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto p-4 md:p-0 bg-slate-50 md:bg-transparent rounded-xl border border-slate-100 md:border-none">
          <div className="text-center md:text-right">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Lead Score</div>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full font-black text-2xl bg-gradient-to-br from-indigo-50 to-brand-50 text-indigo-700 ring-4 ring-white shadow-md border border-indigo-100">
              {scoreObj.finalLeadScore}
            </div>
          </div>
          <div className="relative w-full md:w-48 mt-2">
            <select 
              className={`w-full appearance-none px-4 py-2.5 rounded-xl border text-sm font-bold shadow-sm focus:outline focus:outline-2 focus:outline-offset-2 transition-colors cursor-pointer ${getStatusColor(localStatus)}`}
              value={localStatus}
              onChange={(e) => setLocalStatus(e.target.value)}
            >
              <option value="To Be Verified">To Be Verified</option>
              <option value="Under Verification">Under Verification</option>
              <option value="Verified">Verified</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
              <ChevronDownIcon />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 text-center group hover:border-brand-300 transition-colors">
          <div className="text-sm font-bold text-slate-500 mb-2">Company Fit (40%)</div>
          <div className="text-3xl font-black text-brand-600">{scoreObj.companyFitScore}</div>
          <p className="text-xs font-medium text-slate-400 mt-2">Target Profile Alignment</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 text-center group hover:border-indigo-300 transition-colors">
          <div className="text-sm font-bold text-slate-500 mb-2">Decision Power (30%)</div>
          <div className="text-3xl font-black text-indigo-600">{scoreObj.decisionPowerScore}</div>
          <p className="text-xs font-medium text-slate-400 mt-2">Authority Level Reached</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 text-center group hover:border-emerald-300 transition-colors">
          <div className="text-sm font-bold text-slate-500 mb-2">Purchase Readiness (30%)</div>
          <div className="text-3xl font-black text-emerald-600">{scoreObj.purchaseReadinessScore}</div>
          <p className="text-xs font-medium text-slate-400 mt-2">Market Signals & Intent</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
          <Activity size={18} className="text-brand-600" />
          <h2 className="font-bold text-slate-800">AI Scoring Justification</h2>
        </div>
        <div className="p-6">
          <div className="bg-gradient-to-r from-brand-50 to-indigo-50 border border-brand-100/50 rounded-xl p-5 shadow-inner">
            <p className="text-slate-700 leading-relaxed font-medium">
              {justification}
            </p>
          </div>
        </div>
      </div>

      {signals && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
            <ShieldAlert size={18} className="text-amber-500" />
            <h2 className="font-bold text-slate-800">Business Signals</h2>
          </div>
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Hiring</div>
              <div className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">{signals.hiring}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Technographic</div>
              <div className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">{signals.tech}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Funding</div>
              <div className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">{signals.funding}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">News Sentiment</div>
              <div className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">{signals.newsSentiment}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ChevronDownIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}
