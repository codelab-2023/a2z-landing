import React, { useState, useEffect } from 'react';
import Snowfall from 'react-snowfall';
import { useTheme } from '../contexts/ThemeContext';

// ─── Snow Theme Overlay ──────────────────────────────────────────────────────
// Renders snowfall + crystal snowflakes + icy overlay when theme = 'snow'
// Renders nothing when theme = 'normal'

export default function ThemeOverlay() {
  const { theme } = useTheme();
  const [crystalImages, setCrystalImages] = useState([]);
  const [snowflakeCount, setSnowflakeCount] = useState(40);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateCount = () => {
      // 16 on mobile for 60-120fps buttery smooth touch scrolling, 42 on desktop
      setSnowflakeCount(window.innerWidth < 768 ? 16 : 42);
    };
    updateCount();
    window.addEventListener('resize', updateCount);

    const sources = [
      '/snowflake-crystal-1.png',
      '/snowflake-crystal-2.png',
      '/snowflake-crystal-3.png',
    ];
    const loaded = [];
    let isMounted = true;

    sources.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loaded.push(img);
        if (isMounted && loaded.length === sources.length) {
          setCrystalImages([...loaded]);
        }
      };
    });

    return () => {
      isMounted = false;
      window.removeEventListener('resize', updateCount);
    };
  }, []);

  if (theme === 'snow') {
    return (
      <>
        {/* ❄️ Falling Snow Crystals — High visibility & 60fps smooth hardware acceleration */}
        <Snowfall
          snowflakeCount={snowflakeCount}
          images={crystalImages.length > 0 ? crystalImages : undefined}
          radius={[10, 22]}
          speed={[0.5, 1.3]}
          wind={[-0.2, 0.7]}
          rotationSpeed={[-0.6, 0.6]}
          enable3DRotation={false}
          style={{
            position: 'fixed',
            top: '64px',
            left: 0,
            width: '100vw',
            height: 'calc(100vh - 64px)',
            zIndex: 30,
            pointerEvents: 'none',
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        />
        {/* 🌨️ Subtle icy blue tint overlay on whole screen - light mode only */}
        <div
          className="dark:hidden"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(219,234,254,0.18) 0%, rgba(239,246,255,0.08) 100%)',
            zIndex: 39,
            pointerEvents: 'none',
          }}
        />

        {/* Snow CSS injection */}
        <style>{`
          /* Snow piled on top of buttons */
          .snow-theme-btn-snow::after {
            content: '';
            display: block;
            position: absolute;
            top: -6px; left: 10%;
            width: 80%; height: 10px;
            background: white;
            border-radius: 50% 50% 0 0;
            box-shadow: 0 -2px 6px rgba(147,197,253,0.6);
            pointer-events: none;
          }

          /* Cool icy glow on cards when snow theme is active */
          body.snow-theme .card-hover-glow:hover {
            box-shadow: 0 0 24px rgba(147, 197, 253, 0.5), 0 4px 32px rgba(147, 197, 253, 0.2) !important;
          }

          /* Icy blue accent override */
          body.snow-theme ::selection {
            background: #93c5fd;
            color: #1e3a5f;
          }
        `}</style>
      </>
    );
  }

  // Normal theme — render nothing
  return null;
}
