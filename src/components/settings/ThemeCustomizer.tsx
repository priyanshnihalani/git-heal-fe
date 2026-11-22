import React, { useState, useEffect } from 'react';
import { Palette, RotateCcw, Check, Sliders } from 'lucide-react';
import type { ThemeConfig } from '../../utils/themeManager';
import {
  THEME_PRESETS,
  getSavedTheme,
  saveTheme,
  resetTheme,
} from '../../utils/themeManager';
import './ThemeCustomizer.css';

interface ColorFieldProps {
  label: string;
  description: string;
  value: string;
  onChange: (val: string) => void;
}

const ColorField: React.FC<ColorFieldProps> = ({ label, description, value, onChange }) => {
  return (
    <div className="color-field-row">
      <div className="color-field-info">
        <label className="color-field-label">{label}</label>
        <span className="color-field-desc">{description}</span>
      </div>

      <div className="color-picker-input-wrap">
        <div
          className="color-swatch-circle"
          style={{ backgroundColor: value }}
        >
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="hidden-color-input"
            aria-label={`Select ${label}`}
          />
        </div>
        <input
          type="text"
          value={value.toUpperCase()}
          onChange={(e) => onChange(e.target.value)}
          className="color-hex-text-input font-mono"
          maxLength={7}
          aria-label={`${label} Hex Code`}
        />
      </div>
    </div>
  );
};

export const ThemeCustomizer: React.FC = () => {
  const [theme, setTheme] = useState<ThemeConfig>(getSavedTheme);
  const [saveBanner, setSaveBanner] = useState(false);

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  const handleSelectPreset = (presetKey: string) => {
    const selected = THEME_PRESETS[presetKey];
    if (selected) {
      setTheme(selected);
      triggerBanner();
    }
  };

  const handleCustomColorChange = (key: keyof ThemeConfig, val: string) => {
    setTheme((prev) => ({
      ...prev,
      presetName: 'Custom Palette',
      [key]: val,
    }));
    triggerBanner();
  };

  const handleReset = () => {
    const def = resetTheme();
    setTheme(def);
    triggerBanner();
  };

  const triggerBanner = () => {
    setSaveBanner(true);
    setTimeout(() => setSaveBanner(false), 2000);
  };

  return (
    <section className="settings-section-card theme-customizer-card" aria-labelledby="heading-theme">
      <div className="section-card-header">
        <div className="theme-header-title-group">
          <Palette size={18} className="theme-header-icon" />
          <div>
            <h2 id="heading-theme" className="section-title">Theme &amp; Custom Colors</h2>
            <p className="section-desc">
              Customize page canvas, surface, text, and dedicated page header colors with real-time live preview.
            </p>
          </div>
        </div>

        <div className="theme-header-actions">
          {saveBanner && (
            <span className="theme-applied-badge">
              <Check size={12} /> Theme Applied
            </span>
          )}
          <button
            type="button"
            className="btn-reset-theme"
            onClick={handleReset}
            title="Reset to default light theme"
          >
            <RotateCcw size={13} />
            <span>Reset Default</span>
          </button>
        </div>
      </div>

      <div className="theme-body-content">
        {/* 1. Theme Presets Row */}
        <div className="theme-presets-block">
          <span className="block-subheading">Pre-configured Themes</span>
          <div className="presets-button-grid">
            {Object.entries(THEME_PRESETS).map(([key, preset]) => {
              const isSelected = theme.presetName === preset.presetName;
              return (
                <button
                  key={key}
                  type="button"
                  className={`preset-choice-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleSelectPreset(key)}
                >
                  <div className="preset-swatch-preview" style={{ background: preset.bg }}>
                    <div
                      className="preset-inner-swatch"
                      style={{ background: preset.surface, borderColor: preset.border }}
                    >
                      <span className="preset-swatch-dot" style={{ background: preset.accent }} />
                    </div>
                  </div>
                  <div className="preset-name-wrap">
                    <span className="preset-title">{preset.presetName}</span>
                    {isSelected && <Check size={13} className="preset-check-icon" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Custom Color Pickers Grid */}
        <div className="custom-colors-block">
          <div className="block-title-row">
            <Sliders size={14} />
            <span className="block-subheading">Custom Color Tuning</span>
          </div>

          <div className="colors-fields-grid">
            {/* Dedicated Page Headers Customization */}
            <ColorField
              label="Page Header Title"
              description="Large heading color for page titles across all screens"
              value={theme.headerTitle}
              onChange={(val) => handleCustomColorChange('headerTitle', val)}
            />

            <ColorField
              label="Page Header Subtitle"
              description="Descriptive helper text beneath page titles"
              value={theme.headerDesc}
              onChange={(val) => handleCustomColorChange('headerDesc', val)}
            />

            <ColorField
              label="App Canvas Background"
              description="Main background behind pages and navigation"
              value={theme.bg}
              onChange={(val) => handleCustomColorChange('bg', val)}
            />

            <ColorField
              label="Card &amp; Surface Background"
              description="Surface color for metric cards, panels, and modals"
              value={theme.surface}
              onChange={(val) => handleCustomColorChange('surface', val)}
            />

            <ColorField
              label="Foreground / Primary Text"
              description="High-contrast color for inner card headings and labels"
              value={theme.textMain}
              onChange={(val) => handleCustomColorChange('textMain', val)}
            />

            <ColorField
              label="Secondary / Muted Text"
              description="Color for card descriptions, timestamps, and badges"
              value={theme.textMuted}
              onChange={(val) => handleCustomColorChange('textMuted', val)}
            />

            <ColorField
              label="Border &amp; Separators"
              description="Dividers and card border strokes"
              value={theme.border}
              onChange={(val) => handleCustomColorChange('border', val)}
            />

            <ColorField
              label="Accent &amp; Highlight Color"
              description="Interactive active indicators and primary buttons"
              value={theme.accent}
              onChange={(val) => handleCustomColorChange('accent', val)}
            />
          </div>
        </div>

        {/* 3. Live Card Preview */}
        <div className="theme-live-preview-box">
          <span className="preview-box-label">Real-time Palette Preview</span>
          <div
            className="preview-canvas-frame"
            style={{ backgroundColor: theme.bg }}
          >
            {/* Live Page Header Preview */}
            <div className="preview-page-header" style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: theme.headerTitle, letterSpacing: '-0.02em' }}>
                Page Header Title
              </div>
              <div style={{ fontSize: 13, color: theme.headerDesc, marginTop: 2 }}>
                Autonomous CI/CD failure investigation and verified patches.
              </div>
            </div>

            <div
              className="preview-card-item"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
              }}
            >
              <div className="preview-card-header">
                <span className="preview-card-title" style={{ color: theme.textMain }}>
                  Autonomous Sandbox
                </span>
                <span
                  className="preview-badge"
                  style={{
                    backgroundColor: theme.accent,
                    color: '#ffffff',
                  }}
                >
                  Active
                </span>
              </div>
              <p className="preview-card-text" style={{ color: theme.textMuted }}>
                Real-time preview of your custom theme applied across all dashboard components.
              </p>
              <div className="preview-card-actions">
                <button
                  type="button"
                  className="preview-btn-accent"
                  style={{ backgroundColor: theme.accent, color: '#ffffff' }}
                >
                  Primary Action
                </button>
                <span
                  className="preview-btn-outline"
                  style={{
                    borderColor: theme.border,
                    color: theme.textMain,
                  }}
                >
                  Outline
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThemeCustomizer;
