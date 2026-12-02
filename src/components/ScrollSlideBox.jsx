import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollSlideBox — True scroll-linked animation.
 * Smoothly glides the card in from left or right in real time as the user scrolls down.
 */
export default function ScrollSlideBox({
  children,
  direction = 'left',
  distance = 380,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(direction === 'none' ? 1 : 0);

  useEffect(() => {
    if (direction === 'none') {
      setProgress(1);
      return undefined;
    }

    let rafId = null;

    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Start sliding in as top enters bottom of viewport, lock 100% aligned once full card is visible on screen
      const raw = (vh * 1.02 - rect.top) / (vh * 0.28);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [direction]);

  if (direction === 'none') {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const sign = direction === 'right' ? 1 : -1;
  const translateX = (1 - progress) * distance * sign;
  const opacity = 0.2 + progress * 0.8;

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{
        ...style,
        transform: `translate3d(${translateX}px, 0, 0)`,
        opacity,
        transition: 'transform 90ms ease-out, opacity 90ms ease-out',
      }}
    >
      {children}
    </div>
  );
}
