import React, { useState } from 'react';
import { EvidenceNode, Language } from '../types';
import { Map, ChevronUp, ChevronDown, Crosshair } from 'lucide-react';
import { playPinClick } from '../utils/audio';

interface MinimapProps {
  nodes: EvidenceNode[];
  activeNodeIndex: number;
  cameraPos: { x: number; y: number; zoom: number };
  onSelectNode: (index: number) => void;
  lang: Language;
}

export const Minimap: React.FC<MinimapProps> = ({
  nodes,
  activeNodeIndex,
  cameraPos,
  onSelectNode,
  lang,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Board dimensions
  const boardW = 3800;
  const boardH = 3200;

  // Minimap preview dimensions
  const mapW = 190;
  const mapH = 160;

  // Coordinate conversion to minimap pixels
  const toMapX = (x: number) => (x / boardW) * mapW;
  const toMapY = (y: number) => (y / boardH) * mapH;

  // Viewport box on minimap
  // cameraPos.x and y is the center point
  const vpW = Math.min((window.innerWidth / (boardW * cameraPos.zoom)) * mapW, mapW);
  const vpH = Math.min((window.innerHeight / (boardH * cameraPos.zoom)) * mapH, mapH);
  const vpX = Math.max(0, Math.min(mapW - vpW, toMapX(cameraPos.x) - vpW / 2));
  const vpY = Math.max(0, Math.min(mapH - vpH, toMapY(cameraPos.y) - vpH / 2));

  return (
    <div className="fixed bottom-4 left-4 z-40 select-none">
      <div className="bg-[#1c140e]/90 border-2 border-[#78350f] rounded-lg shadow-2xl backdrop-blur-md overflow-hidden text-amber-100">
        {/* Header */}
        <div
          className="px-3 py-1.5 bg-[#2b1b11] border-b border-[#78350f]/60 flex items-center justify-between cursor-pointer text-xs font-typewriter font-bold"
          onClick={() => {
            playPinClick();
            setIsCollapsed(!isCollapsed);
          }}
        >
          <div className="flex items-center gap-1.5 text-amber-300">
            <Map className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'نقشهٔ پرونده' : 'CASE RADAR'}</span>
          </div>

          <div className="flex items-center gap-1 text-stone-400 hover:text-white">
            <span className="text-[10px] text-amber-400">
              #{activeNodeIndex + 1}/{nodes.length}
            </span>
            {isCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </div>
        </div>

        {/* Minimap SVG preview */}
        {!isCollapsed && (
          <div className="p-2 relative">
            <div
              className="relative rounded border border-[#78350f]/80 overflow-hidden bg-[#120a06]"
              style={{ width: `${mapW}px`, height: `${mapH}px` }}
            >
              <svg width={mapW} height={mapH} className="absolute inset-0">
                {/* Background grid lines */}
                <defs>
                  <pattern id="mini-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#2d1d12" strokeWidth="0.8" />
                  </pattern>
                </defs>
                <rect width={mapW} height={mapH} fill="url(#mini-grid)" />

                {/* Strings between nodes */}
                {nodes.slice(0, -1).map((node, i) => {
                  const next = nodes[i + 1];
                  const isCurrent = i === activeNodeIndex || i + 1 === activeNodeIndex;
                  return (
                    <line
                      key={`mini-string-${i}`}
                      x1={toMapX(node.x)}
                      y1={toMapY(node.y)}
                      x2={toMapX(next.x)}
                      y2={toMapY(next.y)}
                      stroke={isCurrent ? '#ef4444' : '#7f1d1d'}
                      strokeWidth={isCurrent ? 1.8 : 1}
                      strokeDasharray={isCurrent ? 'none' : '2 2'}
                    />
                  );
                })}

                {/* Nodes Pushpins */}
                {nodes.map((node, i) => {
                  const mx = toMapX(node.x);
                  const my = toMapY(node.y);
                  const isActive = i === activeNodeIndex;

                  return (
                    <g
                      key={`mini-node-${node.id}`}
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playPinClick();
                        onSelectNode(i);
                      }}
                    >
                      {isActive && (
                        <circle cx={mx} cy={my} r="7" fill="none" stroke="#ef4444" strokeWidth="1.2" className="animate-ping" />
                      )}
                      <circle
                        cx={mx}
                        cy={my}
                        r={isActive ? 4 : 2.5}
                        fill={isActive ? '#ef4444' : '#f59e0b'}
                        stroke="#1c1917"
                        strokeWidth="0.8"
                      />
                      <text
                        x={mx}
                        y={my - 4}
                        textAnchor="middle"
                        fill={isActive ? '#fef08a' : '#a8a29e'}
                        fontSize="7"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {i + 1}
                      </text>
                    </g>
                  );
                })}

                {/* Current Viewport Box */}
                <rect
                  x={vpX}
                  y={vpY}
                  width={vpW}
                  height={vpH}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                  className="pointer-events-none opacity-80"
                />
              </svg>

              {/* Viewport center reticle */}
              <div
                className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${toMapX(cameraPos.x)}px`, top: `${toMapY(cameraPos.y)}px` }}
              >
                <Crosshair className="w-3 h-3 text-cyan-400/80" />
              </div>
            </div>

            {/* Quick helper tip */}
            <div className="text-[10px] text-stone-400 font-typewriter text-center mt-1.5 flex items-center justify-center gap-1">
              <span>{lang === 'fa' ? 'برای پرش، روی نشانه‌ها کلیک کنید' : 'Click pins to jump'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
