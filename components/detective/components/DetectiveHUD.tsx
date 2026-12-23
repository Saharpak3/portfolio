import React from 'react';
import { EvidenceNode, Language } from '../types';
import {
  Volume2,
  VolumeX,
  Compass,
  Move,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Search,
  Lamp,
  Languages,
  RotateCcw,
} from 'lucide-react';
import { playPinClick } from '../utils/audio';

interface DetectiveHUDProps {
  nodes: EvidenceNode[];
  activeNodeIndex: number;
  onSelectNode: (index: number) => void;
  onNextNode: () => void;
  onPrevNode: () => void;
  lang: Language;
  onToggleLang: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isFreeRoam: boolean;
  onToggleFreeRoam: () => void;
  isNoirLamp: boolean;
  onToggleNoirLamp: () => void;
  isMagnifier: boolean;
  onToggleMagnifier: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
}

export const DetectiveHUD: React.FC<DetectiveHUDProps> = ({
  nodes,
  activeNodeIndex,
  onSelectNode,
  onNextNode,
  onPrevNode,
  lang,
  onToggleLang,
  isMuted,
  onToggleMute,
  isFreeRoam,
  onToggleFreeRoam,
  isNoirLamp,
  onToggleNoirLamp,
  isMagnifier,
  onToggleMagnifier,
  onZoomIn,
  onZoomOut,
  onResetView,
}) => {
  const isRTL = lang === 'fa';
  const currentNode = nodes[activeNodeIndex];
  const progressPercent = Math.round(((activeNodeIndex + 1) / nodes.length) * 100);

  return (
    <>
      {/* Top Floating Command Bar */}
      <header
        className="fixed top-3 left-3 right-3 z-40 flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-[#1a120c]/90 border-2 border-[#78350f] rounded-xl shadow-2xl backdrop-blur-md text-amber-100 select-none"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        {/* Left / Identity Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-900 border border-red-500 flex items-center justify-center font-typewriter font-black text-amber-200 text-sm shadow">
            SP
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-typewriter text-[11px] sm:text-xs font-bold text-amber-300 tracking-wider">
                {currentNode.clueCode}
              </span>
              <span className="text-stone-500 text-xs hidden sm:inline">•</span>
              <h2 className="text-xs sm:text-sm font-extrabold text-white truncate max-w-[130px] sm:max-w-[280px]">
                {currentNode.title[lang]}
              </h2>
            </div>
            <span className="text-[10px] text-stone-400 font-typewriter hidden sm:block">
              {lang === 'fa' ? 'پروندهٔ تختهٔ کارآگاهی سه‌بعدی سحر پاک' : 'Sahar Pak 3D Investigation Board'}
            </span>
          </div>
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mode Switch: Story Guided vs Free Roam */}
          <button
            onClick={() => {
              playPinClick();
              onToggleFreeRoam();
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-typewriter font-bold transition-all cursor-pointer ${
              isFreeRoam
                ? 'bg-amber-500 text-stone-950 ring-2 ring-amber-300 shadow-md'
                : 'bg-[#2e1d13] text-amber-200 hover:bg-[#3d271a] border border-[#78350f]/60'
            }`}
            title={
              isFreeRoam
                ? lang === 'fa'
                  ? 'حالت گشت آزاد فعال است (درگ و زوم)'
                  : 'Free Roam Active (Drag & Zoom)'
                : lang === 'fa'
                ? 'تغییر به حالت گشت آزاد'
                : 'Switch to Free Roam'
            }
          >
            {isFreeRoam ? <Move className="w-3.5 h-3.5" /> : <Compass className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">
              {isFreeRoam
                ? lang === 'fa'
                  ? 'گشت آزاد'
                  : 'Free Roam'
                : lang === 'fa'
                ? 'مسیر داستان'
                : 'Guided Path'}
            </span>
          </button>

          {/* Noir Lamp Toggle */}
          <button
            onClick={() => {
              playPinClick();
              onToggleNoirLamp();
            }}
            className={`p-1.5 sm:px-2 sm:py-1.5 rounded text-xs font-typewriter font-bold transition-colors cursor-pointer flex items-center gap-1 ${
              isNoirLamp
                ? 'bg-amber-400 text-stone-950'
                : 'bg-[#2e1d13] text-amber-200 hover:bg-[#3d271a] border border-[#78350f]/60'
            }`}
            title={lang === 'fa' ? 'نورافکن کارآگاهی (تاریک / روشن)' : 'Detective Flashlight'}
          >
            <Lamp className="w-4 h-4" />
            <span className="hidden lg:inline">{lang === 'fa' ? 'نورافکن' : 'Lamp'}</span>
          </button>

          {/* Magnifier Tool Toggle */}
          <button
            onClick={() => {
              playPinClick();
              onToggleMagnifier();
            }}
            aria-pressed={isMagnifier}
            className={`p-1.5 sm:px-2 sm:py-1.5 rounded text-xs font-typewriter font-bold transition-colors cursor-pointer flex items-center gap-1 ${
              isMagnifier
                ? 'bg-cyan-500 text-stone-950'
                : 'bg-[#2e1d13] text-amber-200 hover:bg-[#3d271a] border border-[#78350f]/60'
            }`}
            title={lang === 'fa' ? 'ابزار ذره‌بین کارآگاهی' : 'Magnifying Lens'}
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline">{lang === 'fa' ? 'ذره‌بین' : 'Lens'}</span>
          </button>

          {/* Audio Mute/Unmute */}
          <button
            onClick={() => {
              onToggleMute();
            }}
            className="p-1.5 sm:p-2 rounded bg-[#2e1d13] hover:bg-[#3d271a] text-amber-200 border border-[#78350f]/60 transition-colors cursor-pointer"
            aria-label={lang === 'fa' ? 'موسیقی' : 'Music'}
            aria-pressed={!isMuted}
            title={isMuted ? (lang === 'fa' ? 'فعال‌سازی صدا' : 'Unmute Audio') : (lang === 'fa' ? 'قطع صدا' : 'Mute Audio')}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-stone-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => {
              playPinClick();
              onToggleLang();
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-red-900/80 hover:bg-red-800 text-amber-100 text-xs font-bold font-typewriter border border-red-700 transition-colors cursor-pointer"
            title={lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'EN' : 'FA'}</span>
          </button>
        </div>
      </header>

      {/* Bottom Floating Story Navigation Bar */}
      <footer
        className="fixed bottom-3 right-3 left-auto z-40 flex flex-col items-end gap-2 select-none"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center gap-2 bg-[#1a120c]/90 border-2 border-[#78350f] rounded-xl shadow-2xl backdrop-blur-md p-2 text-amber-100">
          {/* Zoom controls */}
          <div className="flex items-center gap-1 border-e border-[#78350f]/60 pe-2">
            <button
              onClick={() => {
                playPinClick();
                onZoomIn();
              }}
              className="p-1.5 rounded hover:bg-[#3d271a] text-amber-200 transition-colors cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                playPinClick();
                onZoomOut();
              }}
              className="p-1.5 rounded hover:bg-[#3d271a] text-amber-200 transition-colors cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                playPinClick();
                onResetView();
              }}
              className="p-1.5 rounded hover:bg-[#3d271a] text-amber-200 transition-colors cursor-pointer"
              title={lang === 'fa' ? 'تنظیم مجدد دوربین' : 'Reset Camera'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Step Backwards */}
          <button
            onClick={() => {
              playPinClick();
              onPrevNode();
            }}
            disabled={activeNodeIndex === 0}
            className={`flex items-center gap-1 px-3 py-1.5 rounded font-typewriter text-xs font-bold transition-all cursor-pointer ${
              activeNodeIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-stone-800 text-stone-500'
                : 'bg-[#2e1d13] hover:bg-stone-800 text-amber-200 border border-[#78350f]/70'
            }`}
          >
            {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span className="hidden sm:inline">{lang === 'fa' ? 'سرنخ قبلی' : 'Prev Lead'}</span>
          </button>

          {/* Clue Index / Indicator */}
          <div className="px-2 font-typewriter text-xs font-bold text-amber-300 text-center min-w-[70px]">
            <span>{activeNodeIndex + 1} / {nodes.length}</span>
            <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden mt-1">
              <div
                className="bg-red-600 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Step Forwards */}
          <button
            onClick={() => {
              playPinClick();
              onNextNode();
            }}
            disabled={activeNodeIndex === nodes.length - 1}
            className={`flex items-center gap-1 px-3 py-1.5 rounded font-typewriter text-xs font-bold transition-all cursor-pointer ${
              activeNodeIndex === nodes.length - 1
                ? 'opacity-40 cursor-not-allowed bg-stone-800 text-stone-500'
                : 'bg-red-800 hover:bg-red-700 text-amber-100 shadow-md ring-1 ring-red-400'
            }`}
          >
            <span className="hidden sm:inline">{lang === 'fa' ? 'سرنخ بعدی' : 'Next Lead'}</span>
            {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Quick Clue Pills on wider screens */}
        <div className="hidden xl:flex items-center gap-1.5 bg-[#120a06]/85 p-1.5 rounded-lg border border-[#78350f]/50 backdrop-blur-sm">
          {nodes.map((n, i) => (
            <button
              key={n.id}
              onClick={() => {
                playPinClick();
                onSelectNode(i);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-typewriter font-bold transition-colors cursor-pointer ${
                i === activeNodeIndex
                  ? 'bg-red-700 text-amber-100'
                  : 'text-stone-400 hover:text-amber-200 hover:bg-stone-800'
              }`}
            >
              #{i + 1} {n.title[lang].split(' ')[0]}
            </button>
          ))}
        </div>
      </footer>
    </>
  );
};
