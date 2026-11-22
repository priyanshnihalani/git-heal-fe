export interface ThemeConfig {
  presetName: string;
  bg: string;
  surface: string;
  border: string;
  textMain: string;
  textMuted: string;
  headerTitle: string;
  headerDesc: string;
  accent: string;
}

export const THEME_PRESETS: Record<string, ThemeConfig> = {
  light: {
    presetName: 'Soigné Crisp Light',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    border: '#E2E8F0',
    textMain: '#0F172A',
    textMuted: '#64748B',
    headerTitle: '#0F172A',
    headerDesc: '#475569',
    accent: '#0F172A',
  },
  antigravity: {
    presetName: 'Antigravity Slate',
    bg: '#0F172A',
    surface: '#1E293B',
    border: '#334155',
    textMain: '#F8FAFC',
    textMuted: '#94A3B8',
    headerTitle: '#FFFFFF',
    headerDesc: '#94A3B8',
    accent: '#6366F1',
  },
  midnight: {
    presetName: 'Midnight Void',
    bg: '#090D16',
    surface: '#111827',
    border: '#1F2937',
    textMain: '#F9FAFB',
    textMuted: '#9CA3AF',
    headerTitle: '#FFFFFF',
    headerDesc: '#9CA3AF',
    accent: '#10B981',
  },
  sepia: {
    presetName: 'Warm Nord Paper',
    bg: '#FBF9F5',
    surface: '#FFFFFF',
    border: '#E7E5E4',
    textMain: '#292524',
    textMuted: '#78716C',
    headerTitle: '#292524',
    headerDesc: '#78716C',
    accent: '#B45309',
  },
};

const THEME_STORAGE_KEY = 'soigne_custom_theme';

export function applyTheme(theme: ThemeConfig): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  root.style.setProperty('--gh-bg', theme.bg);
  root.style.setProperty('--gh-surface', theme.surface);
  root.style.setProperty('--gh-border', theme.border);
  root.style.setProperty('--gh-text-main', theme.textMain);
  root.style.setProperty('--gh-text-muted', theme.textMuted);
  root.style.setProperty('--gh-header-title', theme.headerTitle || theme.textMain);
  root.style.setProperty('--gh-header-desc', theme.headerDesc || theme.textMuted);
  root.style.setProperty('--gh-accent', theme.accent);

  // Set dark mode flag on body if background is dark
  const isDark = isColorDark(theme.bg);
  if (isDark) {
    document.body.classList.add('dark-theme');
    root.style.colorScheme = 'dark';
    root.style.setProperty('--gh-surface-subtle', 'rgba(255, 255, 255, 0.05)');
    root.style.setProperty('--gh-surface-elevated', 'rgba(255, 255, 255, 0.09)');
    root.style.setProperty('--gh-border-subtle', 'rgba(255, 255, 255, 0.12)');
  } else {
    document.body.classList.remove('dark-theme');
    root.style.colorScheme = 'light';
    root.style.setProperty('--gh-surface-subtle', '#F8FAFC');
    root.style.setProperty('--gh-surface-elevated', '#F1F5F9');
    root.style.setProperty('--gh-border-subtle', '#E2E8F0');
  }
}

export function getSavedTheme(): ThemeConfig {
  if (typeof localStorage === 'undefined') return THEME_PRESETS.light;
  const raw = localStorage.getItem(THEME_STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return {
        ...THEME_PRESETS.light,
        ...parsed,
        headerTitle: parsed.headerTitle || parsed.textMain || '#0F172A',
        headerDesc: parsed.headerDesc || parsed.textMuted || '#475569',
      };
    } catch {
      return THEME_PRESETS.light;
    }
  }
  return THEME_PRESETS.light;
}

export function saveTheme(theme: ThemeConfig): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
  applyTheme(theme);
}

export function resetTheme(): ThemeConfig {
  const defaultTheme = THEME_PRESETS.light;
  saveTheme(defaultTheme);
  return defaultTheme;
}

function isColorDark(hex: string): boolean {
  let c = hex.substring(1);
  if (c.length === 3) c = c.split('').map((x) => x + x).join('');
  const num = parseInt(c, 16);
  if (isNaN(num)) return false;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  // Perceived brightness formula
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 128;
}
