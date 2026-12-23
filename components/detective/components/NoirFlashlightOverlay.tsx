import React, { useState, useEffect } from 'react';

interface NoirFlashlightOverlayProps {
  enabled: boolean;
}

export const NoirFlashlightOverlay: React.FC<NoirFlashlightOverlayProps> = ({ enabled }) => {
  const [pos, setPos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-500"
      style={{
        background: `radial-gradient(circle 380px at ${pos.x}px ${pos.y}px, rgba(254, 240, 138, 0.08) 0%, rgba(18, 14, 11, 0.45) 50%, rgba(10, 6, 4, 0.88) 100%)`,
      }}
    />
  );
};
