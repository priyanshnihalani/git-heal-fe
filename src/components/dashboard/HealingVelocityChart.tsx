import React, { useState } from 'react';
import { CheckCircle2, TrendingUp, Clock } from 'lucide-react';
import './HealingVelocityChart.css';

interface DayPoint {
  id: string;
  day: string;
  date: string;
  x: number; // percentage or SVG coordinate
  intercepted: number;
  healed: number;
}

const TIMELINE_POINTS: DayPoint[] = [
  { id: 'p1', day: 'Mon', date: 'Oct 27', x: 40, intercepted: 3, healed: 2 },
  { id: 'p2', day: 'Tue', date: 'Oct 28', x: 120, intercepted: 1, healed: 1 },
  { id: 'p3', day: 'Wed', date: 'Oct 29', x: 200, intercepted: 4, healed: 4 },
  { id: 'p4', day: 'Thu', date: 'Oct 30', x: 280, intercepted: 2, healed: 2 },
  { id: 'p5', day: 'Fri', date: 'Oct 31', x: 360, intercepted: 5, healed: 4 },
  { id: 'p6', day: 'Sat', date: 'Nov 01', x: 440, intercepted: 1, healed: 1 },
  { id: 'p7', day: 'Sun', date: 'Nov 02', x: 520, intercepted: 4, healed: 3 },
];

export const HealingVelocityChart: React.FC = () => {
  const [activePoint, setActivePoint] = useState<DayPoint | null>(null);

  // Map values (0 to 6) to SVG y-coordinates (height 150, baseline 125, top 20)
  const getY = (val: number) => 125 - (val / 6) * 105;

  // Build SVG smooth path strings
  // Points: (40, y1), (120, y2), (200, y3), (280, y4), (360, y5), (440, y6), (520, y7)
  const interceptedCoords = TIMELINE_POINTS.map((p) => ({ x: p.x, y: getY(p.intercepted) }));
  const healedCoords = TIMELINE_POINTS.map((p) => ({ x: p.x, y: getY(p.healed) }));

  // Catmull-Rom or smooth cubic Bezier path generator
  const createSmoothPath = (pts: { x: number; y: number }[]) => {
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cp1x = p0.x + (p1.x - p0.x) / 2;
      const cp1y = p0.y;
      const cp2x = p0.x + (p1.x - p0.x) / 2;
      const cp2y = p1.y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const interceptedLinePath = createSmoothPath(interceptedCoords);
  const healedLinePath = createSmoothPath(healedCoords);

  // Closed area paths for gradient fills
  const interceptedAreaPath = `${interceptedLinePath} L ${interceptedCoords[interceptedCoords.length - 1].x} 135 L ${interceptedCoords[0].x} 135 Z`;
  const healedAreaPath = `${healedLinePath} L ${healedCoords[healedCoords.length - 1].x} 135 L ${healedCoords[0].x} 135 Z`;

  return (
    <div className="timeline-chart-card">
      <div className="timeline-card-header">
        <div className="timeline-title-group">
          <div className="timeline-icon-wrap">
            <TrendingUp size={16} />
          </div>
          <div>
            <h3 className="timeline-card-title">7-Day CI Self-Healing Timeline</h3>
            <p className="timeline-card-desc">Continuous telemetry: failures intercepted vs patches verified in sandbox</p>
          </div>
        </div>

        <div className="timeline-legend">
          <div className="legend-item">
            <span className="legend-bullet bullet-intercepted" />
            <span className="legend-label">Intercepted Failures (20)</span>
          </div>
          <div className="legend-item">
            <span className="legend-bullet bullet-healed" />
            <span className="legend-label">Verified &amp; Healed PRs (17)</span>
          </div>
        </div>
      </div>

      {/* SVG Interactive Timeline Wave */}
      <div className="timeline-svg-container">
        <svg
          viewBox="0 0 560 145"
          className="timeline-svg-canvas"
          preserveAspectRatio="none"
          role="img"
          aria-label="7-Day CI Self-Healing Timeline Chart"
        >
          <defs>
            {/* Indigo Area Gradient */}
            <linearGradient id="gradIntercepted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
            </linearGradient>

            {/* Emerald Area Gradient */}
            <linearGradient id="gradHealed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>

            {/* Drop Shadows */}
            <filter id="glowLine" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#6366f1" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Horizontal Reference Lines */}
          <line x1="20" y1="30" x2="540" y2="30" stroke="#f1f5f9" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="20" y1="75" x2="540" y2="75" stroke="#f1f5f9" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="20" y1="125" x2="540" y2="125" stroke="#e2e8f0" strokeWidth="1" />

          {/* Area Fills */}
          <path d={interceptedAreaPath} fill="url(#gradIntercepted)" />
          <path d={healedAreaPath} fill="url(#gradHealed)" />

          {/* Stroke Lines */}
          <path
            d={interceptedLinePath}
            fill="none"
            stroke="#6366f1"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#glowLine)"
          />
          <path
            d={healedLinePath}
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Interactive Hover Vertical Guide */}
          {activePoint && (
            <line
              x1={activePoint.x}
              y1="15"
              x2={activePoint.x}
              y2="125"
              stroke="#0f172a"
              strokeDasharray="2 2"
              strokeWidth="1.2"
              opacity="0.6"
            />
          )}

          {/* Circular Milestone Nodes */}
          {TIMELINE_POINTS.map((p) => {
            const yIntercepted = getY(p.intercepted);
            const yHealed = getY(p.healed);
            const isHovered = activePoint?.id === p.id;

            return (
              <g key={p.id}>
                {/* Node for Intercepted */}
                <circle
                  cx={p.x}
                  cy={yIntercepted}
                  r={isHovered ? 5.5 : 3.5}
                  fill="#ffffff"
                  stroke="#6366f1"
                  strokeWidth={isHovered ? 3 : 2}
                  className="timeline-node"
                />

                {/* Node for Healed */}
                <circle
                  cx={p.x}
                  cy={yHealed}
                  r={isHovered ? 5.5 : 3.5}
                  fill="#ffffff"
                  stroke="#10b981"
                  strokeWidth={isHovered ? 3 : 2}
                  className="timeline-node"
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip Card */}
        {activePoint && (
          <div
            className="timeline-floating-tooltip"
            style={{ left: `${(activePoint.x / 560) * 100}%` }}
          >
            <span className="tooltip-date-badge">{activePoint.date}</span>
            <div className="tooltip-line">
              <span className="tooltip-dot bullet-intercepted" />
              <span>{activePoint.intercepted} Intercepted</span>
            </div>
            <div className="tooltip-line">
              <span className="tooltip-dot bullet-healed" />
              <span>{activePoint.healed} Patches Verified</span>
            </div>
          </div>
        )}

        {/* X-Axis Timeline Days Bar */}
        <div className="timeline-days-axis">
          {TIMELINE_POINTS.map((p) => {
            const isHovered = activePoint?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`axis-day-btn ${isHovered ? 'is-active' : ''}`}
                onMouseEnter={() => setActivePoint(p)}
                onMouseLeave={() => setActivePoint(null)}
                onFocus={() => setActivePoint(p)}
                onBlur={() => setActivePoint(null)}
              >
                <span className="day-name">{p.day}</span>
                <span className="day-subdate">{p.date.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Metrics Strip */}
      <div className="timeline-footer-bar">
        <div className="footer-metric-pill">
          <Clock size={13} className="pill-icon text-indigo" />
          <span>Average Resolution: <strong>42s turnaround</strong></span>
        </div>
        <div className="footer-metric-pill">
          <CheckCircle2 size={13} className="pill-icon text-emerald" />
          <span>Verification Pass Rate: <strong>85% (17 of 20)</strong></span>
        </div>
      </div>
    </div>
  );
};

export default HealingVelocityChart;
