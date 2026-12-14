import React, { useRef } from 'react';
import { Award, ShieldCheck, Printer, Download, X, CheckCircle2, Share2, Calendar, UserCheck } from 'lucide-react';
import { Certificate } from '../types';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  const shareUrl = `${window.location.origin}/certificate/verify/${certificate.certificateNumber}`;

  const handleShare = () => {
    navigator.clipboard.writeText(shareUrl);
    alert(`Certificate verification link copied to clipboard!\n${shareUrl}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-bold tracking-tight">Skillora Official Verified Certificate</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs flex items-center gap-1.5 px-3 font-semibold cursor-pointer"
              title="Copy public verification link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs flex items-center gap-1.5 px-3 font-semibold cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Canvas Frame */}
        <div className="p-6 sm:p-10 bg-slate-50 flex justify-center">
          <div
            ref={printRef}
            className="w-full bg-white border-8 border-double border-slate-800 rounded-xl p-8 sm:p-12 shadow-xl relative overflow-hidden text-center text-slate-900"
          >
            {/* Elegant Ornamental Background Accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/40 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-100/40 rounded-full blur-2xl -ml-10 -mb-10" />

            {/* Header / Seal */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 border-4 border-white shadow-md flex items-center justify-center text-slate-950 mb-3">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-slate-950 font-serif">
                Skillora Technical Assessment Board
              </h2>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-0.5">
                Certificate of Technical Competency & Engineering Distinction
              </p>
            </div>

            {/* Body */}
            <div className="space-y-4 my-6">
              <p className="text-xs text-slate-600 uppercase tracking-wider font-semibold">
                This document certifies that
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-indigo-900 underline decoration-amber-400 decoration-2 underline-offset-8">
                {certificate.studentName}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed pt-2">
                has successfully passed the rigorous technical examination in{' '}
                <strong className="text-slate-900">{certificate.courseOrQuizTitle}</strong> with a distinction grade of{' '}
                <strong className="text-emerald-700 font-bold">{certificate.percentage}%</strong>, meeting the 90%+ qualification standard.
              </p>
            </div>

            {/* Metadata Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 my-6 text-xs text-slate-700 font-medium border-y border-slate-200 py-3">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Issued: {new Date(certificate.issueDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5 font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Cert ID: <strong>{certificate.certificateNumber}</strong></span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-800 font-bold uppercase text-[10px]">Verified Credential</span>
              </div>
            </div>

            {/* Footer / Signatures */}
            <div className="pt-6 grid grid-cols-2 gap-8 items-end max-w-md mx-auto text-center">
              <div className="border-t border-slate-400 pt-2">
                <p className="font-serif italic text-sm text-slate-800 font-bold">{certificate.signatoryName || 'Dr. Radhika Sen'}</p>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">
                  {certificate.signatoryRole || 'Director of Certifications'}
                </p>
              </div>
              <div className="border-t border-slate-400 pt-2">
                <p className="font-serif italic text-sm text-slate-800 font-bold">Skillora Academic Council</p>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">
                  Accredited Certification Authority
                </p>
              </div>
            </div>

            <div className="mt-8 text-[10px] text-slate-400">
              Verify online authenticity anytime at: {window.location.host}/certificate/verify/{certificate.certificateNumber}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
