import React, { useEffect, useRef } from 'react';
import { ProjectEvidence, Language } from '../types';
import { X, ExternalLink, ShieldAlert, CheckCircle2, FileText } from 'lucide-react';
import { playPaperRustle } from '../utils/audio';

interface CaseInspectionModalProps {
  project: ProjectEvidence | null;
  onClose: () => void;
  lang: Language;
}

export const CaseInspectionModal: React.FC<CaseInspectionModalProps> = ({
  project,
  onClose,
  lang,
}) => {
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement;
    closeButton.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playPaperRustle();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose, project]);

  if (!project) return null;

  const isRTL = lang === 'fa';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn"
      onClick={() => {
        playPaperRustle();
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#f8f3e6] border-4 border-[#3e2c1e] rounded-lg shadow-2xl p-6 sm:p-8 text-[#1c1917]"
        role="dialog"
        aria-modal="true"
        aria-label={project.title[lang]}
        dir={isRTL ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundImage: `
            radial-gradient(circle at 10% 20%, rgba(212, 185, 150, 0.22) 0%, transparent 40%),
            linear-gradient(to right, rgba(230, 215, 185, 0.35) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(230, 215, 185, 0.35) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 30px 30px, 30px 30px',
        }}
      >
        {/* Top Confidential Header Bar */}
        <div className="flex items-center justify-between border-b-2 border-dashed border-[#78350f]/40 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="font-typewriter bg-red-900 text-amber-100 text-xs sm:text-sm px-3 py-1 rounded font-bold uppercase tracking-wider">
              {project.caseBadge}
            </span>
            <span className="font-typewriter text-xs sm:text-sm text-stone-600 font-semibold tracking-wider">
              {lang === 'fa' ? 'پروندهٔ مستندات فنی و شواهد' : 'CLASSIFIED CASE DOSSIER'}
            </span>
          </div>

          <button
            ref={closeButton}
            onClick={() => {
              playPaperRustle();
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-stone-300 transition-colors text-stone-700 hover:text-red-700 cursor-pointer"
            aria-label="Close dossier"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Project Title & Category */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs uppercase font-typewriter tracking-widest text-amber-800 font-bold block mb-1">
              {project.category[lang]}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              {project.title[lang]}
            </h2>
          </div>

          {/* Stamp Badge */}
          <div
            className={`self-start sm:self-auto px-4 py-1.5 font-typewriter text-xs sm:text-sm font-bold border-2 transform -rotate-2 ${
              project.isConfidential
                ? 'text-red-700 border-red-700 bg-red-100/60'
                : 'text-emerald-800 border-emerald-800 bg-emerald-100/60'
            }`}
          >
            {project.isConfidential
              ? lang === 'fa'
                ? 'سازمانی — فوق محرمانه'
                : 'ENTERPRISE RESTRICTED'
              : lang === 'fa'
              ? 'تأییدشده و فعال'
              : 'VERIFIED & DEPLOYED'}
          </div>
        </div>

        {/* Project Visual Evidence / Screenshot */}
        {project.image && <div className="relative my-4 rounded border-2 border-stone-800/40 overflow-hidden shadow-md bg-stone-900 aspect-video">
          <img
            src={project.image}
            alt={project.title[lang]}
            className="w-full h-full object-cover object-center"
          />
          {project.isConfidential && (
            <div className="absolute top-3 right-3 bg-red-900/90 text-red-100 text-xs px-3 py-1 rounded flex items-center gap-1.5 font-typewriter font-semibold shadow backdrop-blur-sm">
              <ShieldAlert className="w-4 h-4 text-amber-300" />
              {lang === 'fa' ? 'محصول سازمان' : 'RESTRICTED ACCESS'}
            </div>
          )}
        </div>}

        {/* Detailed Breakdown */}
        <div className="space-y-4 my-6 text-sm sm:text-base leading-relaxed text-stone-800 font-medium">
          <p className="border-s-4 border-amber-700 ps-3.5 py-1 bg-amber-900/5 rounded-e">
            {project.description[lang]}
          </p>

          <p>{project.longDescription[lang]}</p>

          {/* Key Forensic Metrics / Findings */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="bg-stone-200/60 rounded p-4 border border-stone-300">
              <h4 className="font-typewriter text-xs uppercase text-stone-700 font-bold tracking-wider mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-800" />
                {lang === 'fa' ? 'یافته‌های فنی و خروجی‌ها:' : 'KEY FORENSIC METRICS:'}
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                {project.metrics.map((metric, i) => (
                  <li key={i} className="flex items-center gap-2 text-stone-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{metric[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Confidential Notice */}
          {project.confidentialNote && (
            <div className="p-3 bg-red-50 border border-red-300 rounded text-xs text-red-800 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{project.confidentialNote[lang]}</span>
            </div>
          )}
        </div>

        {/* Tech Weapons & Stack Tags */}
        <div className="mb-6">
          <h4 className="font-typewriter text-xs uppercase text-stone-600 font-bold tracking-wider mb-2">
            {lang === 'fa' ? 'فناوری‌های به‌کاررفته در صحنه:' : 'TECH WEAPONS IDENTIFIED:'}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-typewriter text-xs bg-[#e2d5be] text-stone-900 px-3 py-1 rounded border border-stone-400 font-semibold"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-dashed border-[#78350f]/30">
          <button
            onClick={() => {
              playPaperRustle();
              onClose();
            }}
            className="px-5 py-2.5 rounded text-sm font-semibold bg-stone-300 hover:bg-stone-400 text-stone-800 transition-colors cursor-pointer"
          >
            {lang === 'fa' ? 'بستن پرونده' : 'Close Dossier'}
          </button>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded text-sm font-bold bg-red-800 hover:bg-red-700 text-amber-100 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{project.linkLabel ? project.linkLabel[lang] : lang === 'fa' ? 'مشاهده سایت' : 'Open Website'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
