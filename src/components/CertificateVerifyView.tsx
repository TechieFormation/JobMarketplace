import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  XCircle,
  Award,
  Calendar,
  Building,
  Printer,
  Share2,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import { CertificateModal } from './CertificateModal';

interface CertificateVerifyViewProps {
  initialCertId?: string;
}

export const CertificateVerifyView: React.FC<CertificateVerifyViewProps> = ({
  initialCertId = '',
}) => {
  const [certInput, setCertInput] = useState(initialCertId || 'SKILLORA-2026-CERT-9402');
  const [loading, setLoading] = useState(false);
  const [verifiedCert, setVerifiedCert] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [showFullCert, setShowFullCert] = useState(false);

  useEffect(() => {
    if (initialCertId) {
      handleVerify(initialCertId);
    } else {
      handleVerify('SKILLORA-2026-CERT-9402');
    }
  }, [initialCertId]);

  const handleVerify = async (idToSearch?: string) => {
    const id = (idToSearch || certInput).trim();
    if (!id) return;

    setLoading(true);
    setError(null);
    setVerifiedCert(null);

    const res = await apiRequest(`/api/certificates/verify/${id}`);
    setLoading(false);

    if (res.success && res.certificate) {
      setVerifiedCert(res.certificate);
    } else {
      setError(res.message || 'No credential records found with this certificate number.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-xs">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
          Public Certificate Verification Registry
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2">
          Verify the authenticity of any Skillora distinction credential issued for technical assessments and coursework.
        </p>
      </div>

      {/* Verification Lookup Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleVerify();
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              required
              value={certInput}
              onChange={(e) => setCertInput(e.target.value.toUpperCase())}
              placeholder="e.g. SKILLORA-2026-CERT-9402"
              className="w-full pl-10 pr-4 py-2.5 font-mono text-xs uppercase rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer transition-colors"
          >
            {loading ? 'Verifying...' : 'Verify Authenticity'}
          </button>
        </form>
      </div>

      {/* Lookup Results */}
      {error && (
        <div className="p-6 bg-white rounded-2xl border border-rose-200 text-center shadow-xs">
          <XCircle className="w-10 h-10 text-rose-500 mx-auto mb-2" />
          <h3 className="text-base font-bold text-slate-900">Verification Failed</h3>
          <p className="text-xs text-rose-700 mt-1 max-w-md mx-auto">{error}</p>
        </div>
      )}

      {verifiedCert && (
        <div className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 shadow-md">
          {/* Top Stamp */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Official Cryptographically Verified Credential
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1 font-mono">
                  {verifiedCert.certificateNumber}
                </h2>
              </div>
            </div>

            <button
              onClick={() => setShowFullCert(true)}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Inspect Official Document</span>
            </button>
          </div>

          {/* Certificate Record Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 text-xs">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
              <span className="text-slate-400 font-semibold block">Issued Recipient:</span>
              <p className="text-base font-black text-slate-900">{verifiedCert.studentName}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
              <span className="text-slate-400 font-semibold block">Examination Title:</span>
              <p className="text-base font-black text-slate-900">{verifiedCert.courseOrQuizTitle}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
              <span className="text-slate-400 font-semibold block">Distinction Score Percentage:</span>
              <p className="text-base font-black text-emerald-700">{verifiedCert.percentage}%</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
              <span className="text-slate-400 font-semibold block">Issue Timestamp:</span>
              <p className="text-base font-black text-slate-900">
                {new Date(verifiedCert.issueDate).toLocaleDateString('en-US', { dateStyle: 'long' })}
              </p>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-950 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Certified by <strong>{verifiedCert.organization}</strong> ({verifiedCert.signatoryName}, {verifiedCert.signatoryRole}). Status: <strong>VALID</strong>.
            </span>
          </div>
        </div>
      )}

      {showFullCert && verifiedCert && (
        <CertificateModal
          certificate={verifiedCert}
          onClose={() => setShowFullCert(false)}
        />
      )}
    </div>
  );
};
