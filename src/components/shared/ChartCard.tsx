import React, { useId, useState } from 'react';
import { StatusBadge } from './StatusBadge';

export interface ChartPoint {
  label: string;
  value: number;
}

interface ChartCardProps {
  title: string;
  subtitle: string;
  data: ChartPoint[];
  unit?: string;
  variant?: 'area' | 'bar';
  accentColor?: '#1677FF' | '#20D6C5';
  isSample?: boolean;
}

export function ChartCard({
  title,
  subtitle,
  data,
  unit = '',
  variant = 'area',
  accentColor = '#1677FF',
  isSample = false,
}: ChartCardProps) {
  const gradientId = useId();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 560;
  const height = 190;
  const padX = 28;
  const padTop = 18;
  const padBottom = 28;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(...data.map((d) => d.value), 1) * 1.15;
  const minVal = variant === 'area' ? Math.min(...data.map((d) => d.value), 0) * 0.85 : 0;
  const range = Math.max(maxVal - minVal, 1);

  const points = data.map((d, i) => {
    const x =
      data.length === 1 ? padX + plotW / 2 : padX + (i / (data.length - 1)) * plotW;
    const y = padTop + plotH - ((d.value - minVal) / range) * plotH;
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : '';

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];

  return (
    <section className="rounded-xl bg-[#111E32] border border-[#1E3354] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-base font-semibold text-white">{title}</h3>
          <p className="text-xs text-[#8292A8] mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          {activePoint && (
            <span className="font-mono text-sm font-semibold text-white tabular-nums">
              {activePoint.label}: {activePoint.value.toFixed(2)}
              {unit ? ` ${unit}` : ''}
            </span>
          )}
          {isSample && <StatusBadge status="sample" surface="dark" />}
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-44 sm:h-48 select-none"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal reference gridlines */}
          {[0, 0.33, 0.66, 1].map((step) => {
            const y = padTop + plotH * step;
            return (
              <line
                key={step}
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="#1E3354"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
            );
          })}

          {variant === 'area' ? (
            <>
              <path d={areaPath} fill={`url(#${gradientId})`} />
              <path
                d={linePath}
                fill="none"
                stroke={accentColor}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {points.map((p, idx) => (
                <g key={p.label}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hoveredIdx === idx ? 5.5 : 3.5}
                    fill={hoveredIdx === idx ? '#FFFFFF' : accentColor}
                    stroke={accentColor}
                    strokeWidth="2"
                    className="transition-all duration-150 cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  />
                  <text
                    x={p.x}
                    y={height - 8}
                    textAnchor="middle"
                    className="fill-[#8292A8] text-[11px]"
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </>
          ) : (
            points.map((p, idx) => {
              const barW = Math.min(36, plotW / Math.max(points.length * 1.8, 1));
              const barH = padTop + plotH - p.y;
              return (
                <g
                  key={p.label}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <rect
                    x={p.x - barW / 2}
                    y={p.y}
                    width={barW}
                    height={Math.max(barH, 2)}
                    rx="4"
                    fill={accentColor}
                    fillOpacity={hoveredIdx === idx ? 0.95 : 0.72}
                  />
                  <text
                    x={p.x}
                    y={height - 8}
                    textAnchor="middle"
                    className="fill-[#8292A8] text-[11px]"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })
          )}
        </svg>
      </div>
    </section>
  );
}
