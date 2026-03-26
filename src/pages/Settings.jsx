import React from 'react';
import { Settings as SettingsIcon, Sliders, ShieldCheck } from 'lucide-react';
import { SCORE_WEIGHTS } from '../utils/scoring';

export default function Settings() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between border-b border-slate-200 pb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white border border-slate-200 shadow-sm rounded-xl">
            <SettingsIcon className="text-brand-600" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Settings</h1>
            <p className="text-sm text-slate-500 mt-1">Platform configuration and scoring algorithm parameters.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-200 text-sm font-semibold">
          <ShieldCheck size={16} /> All systems operational
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
          <Sliders size={20} className="text-brand-600" />
          <h2 className="text-lg font-bold text-slate-800">Scoring Weightages <span className="text-xs font-semibold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full ml-2">Read-only</span></h2>
        </div>
        <div className="p-6 space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold text-slate-800">Company Fit</span>
              <span className="text-sm font-bold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full">{SCORE_WEIGHTS.companyFit * 100}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: `${SCORE_WEIGHTS.companyFit * 100}%` }}></div>
            </div>
            <p className="text-sm text-slate-500 mt-2">Evaluates how well the prospect's tech stack, industry, and size aligns with i2e target profiles.</p>
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold text-slate-800">Decision Power</span>
              <span className="text-sm font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">{SCORE_WEIGHTS.decisionPower * 100}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${SCORE_WEIGHTS.decisionPower * 100}%` }}></div>
            </div>
            <p className="text-sm text-slate-500 mt-2">Calculates aggregate authority based on the seniority levels of identified decision makers within the account.</p>
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold text-slate-800">Purchase Readiness</span>
              <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">{SCORE_WEIGHTS.purchaseReadiness * 100}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${SCORE_WEIGHTS.purchaseReadiness * 100}%` }}></div>
            </div>
            <p className="text-sm text-slate-500 mt-2">Interprets market signals, hiring momentum, and news sentiment to gauge short-term buying intent.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
