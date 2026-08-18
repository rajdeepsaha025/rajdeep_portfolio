import React, { useRef, useState } from 'react';
import type { ReactNode, CSSProperties } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
}

const glowColorMap: Record<string, { h: number; s: number }> = {
  blue:   { h: 220, s: 100 },
  purple: { h: 280, s: 100 },
  green:  { h: 140, s: 80  },
  red:    { h: 0,   s: 100 },
  orange: { h: 30,  s: 100 },
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96',
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { h, s } = glowColorMap[glowColor];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only track on desktop or devices with hover
    if (window.matchMedia('(hover: none)').matches) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const sizeClasses = customSize ? '' : sizeMap[size];

  const inlineSize: CSSProperties = {};
  if (width !== undefined) inlineSize.width = typeof width === 'number' ? `${width}px` : width;
  if (height !== undefined) inlineSize.height = typeof height === 'number' ? `${height}px` : height;

  const spotOpacity = isHovered ? 0.18 : 0;
  const borderOpacity = isHovered ? 1 : 0;

  // Main background spotlight (inside the card)
  const bgGradient = `radial-gradient(
    200px 200px at var(--mouse-x, 0px) var(--mouse-y, 0px),
    hsla(${h}, ${s}%, 65%, ${spotOpacity}),
    transparent
  )`;

  // Border glow (before pseudo-element) — simulated with box-shadow
  const glowShadow = isHovered
    ? `0 0 0 1.5px hsla(${h}, ${s}%, 60%, ${borderOpacity * 0.6}),
       0 0 20px 2px hsla(${h}, ${s}%, 60%, ${borderOpacity * 0.25})`
    : '0 0 0 1.5px hsla(0, 0%, 60%, 0.15)';

  const cardStyle: CSSProperties = {
    position: 'relative',
    background: `${bgGradient}, hsl(0 0% 60% / 0.07)`,
    boxShadow: glowShadow,
    border: '1.5px solid transparent',
    borderRadius: '14px',
    transition: 'box-shadow 0.3s ease',
    touchAction: 'none',
    overflow: 'hidden',
    ...inlineSize,
  };

  return (
    <div
      ref={cardRef}
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className={`
        ${sizeClasses}
        ${!customSize ? 'aspect-[3/4]' : ''}
        rounded-2xl
        relative
        grid
        grid-rows-[1fr_auto]
        shadow-[0_1rem_2rem_-1rem_rgba(0,0,0,0.5)]
        p-4
        gap-4
        backdrop-blur-[2px]
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export { GlowCard };