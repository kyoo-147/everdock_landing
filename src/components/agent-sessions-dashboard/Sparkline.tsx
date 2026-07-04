import React from 'react';

interface SparklineProps {
  data: number[];
  color: string;
  fill?: boolean;
  className?: string;
}

export default function Sparkline({ data, color, fill = false, className = '' }: SparklineProps) {
  if (!data || data.length === 0) return null;

  const width = 120;
  const height = 40;
  const padding = 2;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((val, idx) => {
    const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
    // Invert Y so higher values are at the top
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    return { x, y };
  });

  // Create SVG path string
  let pathStr = '';
  if (points.length > 0) {
    pathStr = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      // Use smooth quadratic bezier curve
      const prev = points[i - 1];
      const curr = points[i];
      const cx = (prev.x + curr.x) / 2;
      const cy = (prev.y + curr.y) / 2;
      pathStr += ` Q ${prev.x} ${prev.y}, ${cx} ${cy}`;
      if (i === points.length - 1) {
        pathStr += ` T ${curr.x} ${curr.y}`;
      }
    }
  }

  // Create area path string for filled effect
  const areaPathStr = pathStr
    ? `${pathStr} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`
    : '';

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`overflow-visible ${className}`} preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
      {fill && areaPathStr && (
        <path
          d={areaPathStr}
          fill={`url(#gradient-${color.replace('#', '')})`}
          className="transition-all duration-300"
        />
      )}
      <path
        d={pathStr}
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-300"
      />
      {fill && (
        <defs>
          <linearGradient id={`gradient-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
}
