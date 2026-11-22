import React from 'react';
import { useLocation } from 'react-router-dom';
import LimitBanner from './LimitBanner';
import FloatingSidebar from './FloatingSidebar';
import './AppShell.css';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const location = useLocation();

  const isFormPage = location.pathname === '/settings' || location.pathname === '/onboarding';
  const containerClass = isFormPage ? 'layout-container-form' : 'layout-container-app';

  return (
    <div className="app-shell-layout">
      {/* 1. Floating Capsule Sidebar Dock */}
      <FloatingSidebar />

      {/* 2. Main Content Viewport (Clean, Uncluttered, No Redundant Top Header) */}
      <div className="app-main-viewport">
        {/* Global Limit / Warning Banner */}
        <LimitBanner />

        {/* Main Page Area */}
        <main className={`app-shell-content ${containerClass}`}>
          {children}
        </main>

        {/* Small Pinned Footer */}
        <footer className="app-shell-footer">
          <div className="footer-inner">
            <span className="footer-links">
              <a href="#privacy" className="footer-link">Privacy</a>
              <span className="footer-dot" aria-hidden="true">·</span>
              <a href="#terms" className="footer-link">Terms</a>
              <span className="footer-dot" aria-hidden="true">·</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                GitHub
              </a>
            </span>
            <span className="footer-copy">Soigné — Autonomous CI/CD Self-Healing</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppShell;
