import React from 'react';
import { EvidenceNode, Language } from '../types';

interface RedYarnSVGProps {
  nodes: EvidenceNode[];
  activeNodeIndex: number;
  onNodeClick?: (index: number) => void;
  lang: Language;
}

export const RedYarnSVG: React.FC<RedYarnSVGProps> = ({
  nodes,
  activeNodeIndex,
  onNodeClick,
  lang,
}) => {
  // Generate smooth curved paths between consecutive nodes with natural gravity sag
  const paths = nodes.slice(0, -1).map((node, i) => {
    const next = nodes[i + 1];
    // Start from top-center pin of node
    const x1 = node.x;
    const y1 = node.y;
    const x2 = next.x;
    const y2 = next.y;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Natural string sag (hangs down slightly due to gravity)
    const sag = Math.min(dist * 0.12, 110);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2 + sag;

    // Control points for cubic bezier
    const cp1x = x1 + dx * 0.3;
    const cp1y = y1 + dy * 0.3 + sag * 0.9;
    const cp2x = x1 + dx * 0.7;
    const cp2y = y1 + dy * 0.7 + sag * 0.9;

    const pathData = `M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`;

    // Angle of string at midpoint for arrow orientation
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    return {
      index: i,
      from: node,
      to: next,
      pathData,
      midX,
      midY,
      angle,
      isActive: i === activeNodeIndex || i + 1 === activeNodeIndex,
      isCurrentTransition: i === activeNodeIndex,
    };
  });

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
      width="3800"
      height="3200"
      viewBox="0 0 3800 3200"
    >
      <defs>
        {/* Glow filter for active strings */}
        <filter id="yarn-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Drop shadow for physical red string */}
        <filter id="string-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="12" stdDeviation="4" floodColor="#0a0502" floodOpacity="0.45" />
        </filter>

        {/* Arrow marker for clues */}
        <marker
          id="red-arrow"
          viewBox="0 0 12 12"
          refX="10"
          refY="6"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 11 6 L 0 11 z" fill="#b91c1c" />
        </marker>

        <marker
          id="active-arrow"
          viewBox="0 0 12 12"
          refX="10"
          refY="6"
          markerWidth="8"
          markerHeight="8"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 11 6 L 0 11 z" fill="#ef4444" />
        </marker>
      </defs>

      {/* Decorative vintage elements: Coffee rings & grid notes */}
      <g className="opacity-70 pointer-events-none">
        {/* Coffee stain #1 */}
        <circle
          cx="1100"
          cy="850"
          r="65"
          fill="none"
          stroke="rgba(115, 65, 30, 0.14)"
          strokeWidth="7"
          filter="url(#string-shadow)"
        />
        <circle cx="1115" cy="860" r="54" fill="none" stroke="rgba(115, 65, 30, 0.08)" strokeWidth="3" />

        {/* Coffee stain #2 */}
        <circle
          cx="2100"
          cy="1950"
          r="80"
          fill="none"
          stroke="rgba(115, 65, 30, 0.12)"
          strokeWidth="9"
        />

        {/* Background compass chalk sketch */}
        <g transform="translate(1980, 920)" opacity="0.18">
          <circle cx="0" cy="0" r="110" fill="none" stroke="#78350f" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="-130" y1="0" x2="130" y2="0" stroke="#78350f" strokeWidth="1.2" />
          <line x1="0" y1="-130" x2="0" y2="130" stroke="#78350f" strokeWidth="1.2" />
          <text x="0" y="-140" textAnchor="middle" fill="#78350f" fontSize="18" fontFamily="monospace">N</text>
          <text x="145" y="6" textAnchor="start" fill="#78350f" fontSize="18" fontFamily="monospace">E</text>
          <text x="0" y="155" textAnchor="middle" fill="#78350f" fontSize="18" fontFamily="monospace">S</text>
          <text x="-145" y="6" textAnchor="end" fill="#78350f" fontSize="18" fontFamily="monospace">W</text>
        </g>
      </g>

      {/* Render all Red Yarn Paths */}
      {paths.map((p) => {
        const isCurrent = p.isCurrentTransition;

        return (
          <g key={`yarn-${p.index}`}>
            {/* Yarn Drop Shadow */}
            <path
              d={p.pathData}
              fill="none"
              stroke="#0a0604"
              strokeWidth="5"
              strokeOpacity="0.32"
              transform="translate(4, 10)"
              strokeLinecap="round"
            />

            {/* Base Red String */}
            <path
              d={p.pathData}
              fill="none"
              stroke={isCurrent ? '#dc2626' : '#991b1b'}
              strokeWidth={isCurrent ? 3.8 : 2.8}
              strokeDasharray={isCurrent ? 'none' : '8 3'}
              strokeLinecap="round"
              className={isCurrent ? 'animate-pulse-yarn' : ''}
              filter={isCurrent ? 'url(#yarn-glow)' : undefined}
            />

            {/* Inner thread highlight for 3D yarn texture */}
            <path
              d={p.pathData}
              fill="none"
              stroke={isCurrent ? '#fca5a5' : '#ef4444'}
              strokeWidth="1.2"
              strokeOpacity="0.8"
              strokeLinecap="round"
            />

            {/* Directional Lead Badge / Chalk Annotation near string midpoint */}
            {p.from.arrowToNext && (
              <g
                transform={`translate(${p.midX}, ${p.midY - 12})`}
                className="pointer-events-auto cursor-pointer"
                onClick={() => onNodeClick && onNodeClick(p.index + 1)}
              >
                {/* Arrow signpost */}
                <rect
                  x="-120"
                  y="-18"
                  width="240"
                  height="36"
                  rx="6"
                  fill="#1c1917"
                  fillOpacity="0.9"
                  stroke={isCurrent ? '#ef4444' : '#78350f'}
                  strokeWidth="1.8"
                  filter="url(#string-shadow)"
                  className="transition-colors hover:stroke-amber-400"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  fill={isCurrent ? '#fef08a' : '#f5f5f4'}
                  fontSize="12.5"
                  fontFamily="'Special Elite', 'Vazirmatn', monospace"
                  fontWeight="bold"
                  letterSpacing="0.04em"
                >
                  {p.from.arrowToNext.label[lang]}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Pushpins at each node origin */}
      {nodes.map((node, idx) => {
        const isCurrentNode = idx === activeNodeIndex;
        return (
          <g
            key={`pin-${node.id}`}
            transform={`translate(${node.x}, ${node.y})`}
            className="pointer-events-auto cursor-pointer"
            onClick={() => onNodeClick && onNodeClick(idx)}
          >
            {/* Pulsing ring around active clue pin */}
            {isCurrentNode && (
              <circle
                cx="0"
                cy="0"
                r="18"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeOpacity="0.75"
                className="animate-ping"
              />
            )}

            {/* Pin head graphic */}
            <circle cx="0" cy="0" r="8" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1.5" filter="url(#string-shadow)" />
            <circle cx="-2" cy="-2" r="2.5" fill="#fef2f2" fillOpacity="0.8" />
          </g>
        );
      })}
    </svg>
  );
};
