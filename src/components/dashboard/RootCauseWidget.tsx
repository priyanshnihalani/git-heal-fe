import React from 'react';
import { Cpu } from 'lucide-react';
import './RootCauseWidget.css';

interface RootCauseCategory {
  label: string;
  percentage: number;
  colorClass: string;
}

const CATEGORIES: RootCauseCategory[] = [
  { label: 'Type & Syntax Regressions', percentage: 48, colorClass: 'bar-indigo' },
  { label: 'Expired Auth & Session Claims', percentage: 32, colorClass: 'bar-emerald' },
  { label: 'Dependency & Schema Mismatches', percentage: 20, colorClass: 'bar-slate' },
];

export const RootCauseWidget: React.FC = () => {
  return (
    <div className="rootcause-widget-card">
      <div className="rootcause-header">
        <div className="rootcause-title-wrap">
          <Cpu size={16} className="rootcause-icon" />
          <h4 className="rootcause-title">AI Root-Cause Distribution</h4>
        </div>
        <span className="rootcause-sub-badge">Last 30 Days</span>
      </div>

      <div className="rootcause-bars-list">
        {CATEGORIES.map((cat) => (
          <div key={cat.label} className="rootcause-item">
            <div className="rootcause-label-row">
              <span className="rootcause-cat-name">{cat.label}</span>
              <span className="rootcause-cat-percent">{cat.percentage}%</span>
            </div>
            <div className="rootcause-track" aria-hidden="true">
              <div
                className={`rootcause-fill ${cat.colorClass}`}
                style={{ width: `${cat.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RootCauseWidget;
