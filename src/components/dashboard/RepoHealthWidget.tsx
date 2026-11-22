import React from 'react';
import { Link } from 'react-router-dom';
import { FolderGit2, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import type { Repo } from '../../types';
import './RepoHealthWidget.css';

interface RepoHealthWidgetProps {
  repos: Repo[];
}

export const RepoHealthWidget: React.FC<RepoHealthWidgetProps> = ({ repos }) => {
  const monitored = repos.filter((r) => r.monitored);

  return (
    <div className="repo-health-widget-card">
      <div className="widget-header-row">
        <div className="widget-title-group">
          <FolderGit2 size={16} className="widget-icon" />
          <h4 className="widget-title">Monitored Repos Health</h4>
        </div>
        <Link to="/repos" className="widget-manage-link" title="Manage all repositories">
          <span>Manage</span>
          <ArrowRight size={12} />
        </Link>
      </div>

      <div className="repo-health-list">
        {monitored.length === 0 ? (
          <div className="empty-widget-state">No repositories monitored.</div>
        ) : (
          monitored.map((r) => {
            const isFailing = r.lastCiStatus === 'failure';
            return (
              <Link
                key={r.id}
                to={`/repos/${r.id}/settings`}
                className="repo-health-item-row"
                title={`Configure ${r.fullName}`}
              >
                <div className="repo-health-identity">
                  <span className="repo-name-label">{r.name}</span>
                  <span className="repo-lang-micro">{r.language}</span>
                </div>

                <div className="repo-health-status-badge">
                  {isFailing ? (
                    <span className="health-badge is-failing">
                      <AlertCircle size={11} />
                      <span>Failing · Triage Armed</span>
                    </span>
                  ) : (
                    <span className="health-badge is-passing">
                      <CheckCircle2 size={11} />
                      <span>Checks Passing</span>
                    </span>
                  )}
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RepoHealthWidget;
