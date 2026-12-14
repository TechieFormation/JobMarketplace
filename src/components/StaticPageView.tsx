import React, { useState, useEffect } from 'react';
import { FileText, Clock, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { StaticPage } from '../types';
import { apiRequest } from '../lib/api';

interface StaticPageViewProps {
  slug: string;
  onNavigate?: (view: string) => void;
}

export const StaticPageView: React.FC<StaticPageViewProps> = ({ slug, onNavigate }) => {
  const [page, setPage] = useState<StaticPage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPage();
  }, [slug]);

  const fetchPage = async () => {
    setLoading(true);
    const res = await apiRequest(`/api/pages/${slug}`);
    if (res.success && res.page) {
      setPage(res.page);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {onNavigate && (
        <button
          onClick={() => onNavigate('jobs')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs font-bold text-slate-600">Loading documentation...</p>
        </div>
      ) : page ? (
        <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-6">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-2">
              <FileText className="w-4 h-4" />
              <span>Official Skillora Policy Document</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {page.title}
            </h1>
            <p className="text-sm text-slate-600 mt-2 font-medium leading-relaxed">
              {page.summary}
            </p>
            <div className="flex items-center gap-2 text-slate-400 text-xs mt-4">
              <Clock className="w-3.5 h-3.5" />
              <span>Last updated: {new Date(page.lastUpdated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-4">
            {page.content}
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Skillora Verified Standard</span>
            </div>
            <div className="flex items-center gap-3">
              {slug !== 'about' && (
                <button onClick={() => onNavigate && onNavigate('about')} className="hover:text-indigo-600 cursor-pointer">
                  About Us
                </button>
              )}
              {slug !== 'privacy' && (
                <button onClick={() => onNavigate && onNavigate('privacy')} className="hover:text-indigo-600 cursor-pointer">
                  Privacy Policy
                </button>
              )}
              {slug !== 'terms' && (
                <button onClick={() => onNavigate && onNavigate('terms')} className="hover:text-indigo-600 cursor-pointer">
                  Terms of Service
                </button>
              )}
            </div>
          </div>
        </article>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <p className="text-sm font-bold text-slate-700">Document not found or currently under revision.</p>
        </div>
      )}
    </div>
  );
};
