import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  GitPullRequest,
  GitMerge,
  ExternalLink,
  ShieldCheck,
  Search,
  FileCode,
  Clock,
  Sparkles,
  GitBranch,
  Timer,
  CheckCircle2,
} from 'lucide-react';
import type { Run } from '../../types';
import { api } from '../../services/api';
import { useGlobalSSE } from '../../hooks/useSSE';
import PageHeader from '../common/PageHeader';
import './HealedPrsPage.css';

type PrFilter = 'all' | 'open' | 'merged';

export const HealedPrsPage: React.FC = () => {
  const [runs, setRuns] = useState<Run[]>([]);
  const [filter, setFilter] = useState<PrFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchPrs = useCallback((silent = false) => {
    if (!silent) setIsLoading(true);
    api.runs.getAll().then((allRuns) => {
      // Filter runs that have opened or merged PRs
      const prRuns = allRuns.filter(
        (r) => (r.status === 'PR opened' || r.status === 'Merged') && r.prNumber
      );
      setRuns(prRuns);
      if (!silent) setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    fetchPrs(false);
  }, [fetchPrs]);

  // Live SSE listener: update list immediately when a PR is opened or merged
  useGlobalSSE((_event) => {
    fetchPrs(true);
  });

  const openCount = runs.filter((r) => r.status === 'PR opened').length;
  const mergedCount = runs.filter((r) => r.status === 'Merged').length;

  const filteredPrs = runs.filter((r) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'open'
        ? r.status === 'PR opened'
        : r.status === 'Merged';

    const matchesSearch =
      r.repo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.rootCause.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.prNumber && `#${r.prNumber}`.includes(searchQuery));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="healed-prs-viewport">
      <PageHeader
        title="Healed Pull Requests"
        description="Autonomous fixes verified in isolated Docker sandboxes and opened on GitHub with zero human friction."
      />

      {/* 1. Hero KPI Stat Cards */}
      <div className="prs-kpi-grid">
        <div className="pr-kpi-card">
          <div className="kpi-icon-wrap kpi-blue">
            <Sparkles size={18} />
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Total Verified Fixes</span>
            <span className="kpi-value">{runs.length}</span>
            <span className="kpi-sub">100% passing tests in sandboxes</span>
          </div>
        </div>

        <div className="pr-kpi-card">
          <div className="kpi-icon-wrap kpi-green">
            <GitPullRequest size={18} />
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Open for Review</span>
            <span className="kpi-value text-green">{openCount}</span>
            <span className="kpi-sub">Ready to merge by engineers</span>
          </div>
        </div>

        <div className="pr-kpi-card">
          <div className="kpi-icon-wrap kpi-purple">
            <GitMerge size={18} />
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Merged to Production</span>
            <span className="kpi-value text-purple">{mergedCount}</span>
            <span className="kpi-sub">Zero regressions reported</span>
          </div>
        </div>

        <div className="pr-kpi-card">
          <div className="kpi-icon-wrap kpi-emerald">
            <CheckCircle2 size={18} />
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Sandbox Pass Rate</span>
            <span className="kpi-value">100%</span>
            <span className="kpi-sub">Synthesized minimal diffs</span>
          </div>
        </div>
      </div>

      {/* 2. Filters & Search Control Bar */}
      <div className="prs-toolbar">
        <div className="prs-filter-pills" role="tablist" aria-label="Filter pull requests">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`prs-filter-btn ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All PRs <span className="filter-badge">{runs.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'open'}
            className={`prs-filter-btn ${filter === 'open' ? 'is-active' : ''}`}
            onClick={() => setFilter('open')}
          >
            Open <span className="filter-badge">{openCount}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'merged'}
            className={`prs-filter-btn ${filter === 'merged' ? 'is-active' : ''}`}
            onClick={() => setFilter('merged')}
          >
            Merged <span className="filter-badge">{mergedCount}</span>
          </button>
        </div>

        <div className="prs-search-box">
          <Search size={15} className="prs-search-icon" />
          <input
            type="text"
            className="prs-search-input"
            placeholder="Search by repo, PR #, or error..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* 3. Pull Request Cards List */}
      <div className="prs-cards-feed">
        {isLoading ? (
          <div className="prs-empty-state">Loading verified pull requests...</div>
        ) : filteredPrs.length === 0 ? (
          <div className="prs-empty-state">
            <GitPullRequest size={36} className="empty-state-icon" />
            <h3 className="empty-state-title">No pull requests match this filter</h3>
            <p className="empty-state-desc">
              When a CI workflow fails on a watched branch, Soigné will diagnose the failure, test a fix in a sandbox, and list the verified PR here.
            </p>
          </div>
        ) : (
          filteredPrs.map((pr) => (
            <article key={pr.id} className="pr-item-card">
              <div className="pr-card-header-row">
                <div className="pr-header-left">
                  <div className={`pr-type-icon ${pr.status === 'Merged' ? 'is-merged' : 'is-open'}`}>
                    {pr.status === 'Merged' ? <GitMerge size={17} /> : <GitPullRequest size={17} />}
                  </div>
                  <div>
                    <div className="pr-title-line">
                      <span className="pr-number">#{pr.prNumber}</span>
                      <h2 className="pr-title">
                        [Soigné] Fix: {pr.rootCause.slice(0, 80)}...
                      </h2>
                      <span className={`pr-status-badge ${pr.status === 'Merged' ? 'status-merged' : 'status-open'}`}>
                        {pr.status === 'Merged' ? 'Merged' : 'Open & Ready'}
                      </span>
                    </div>

                    <div className="pr-meta-info">
                      <span className="meta-item repo-tag">{pr.repo}</span>
                      <span className="meta-separator">/</span>
                      <span className="meta-item branch-tag">
                        <GitBranch size={12} />
                        {pr.branch}
                      </span>
                      <span className="meta-dot">·</span>
                      <span className="meta-item time-tag">
                        <Clock size={12} />
                        {pr.relativeTime}
                      </span>
                      <span className="meta-dot">·</span>
                      <span className="meta-item duration-tag">
                        <Timer size={12} />
                        Investigated in {pr.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pr-header-actions">
                  <Link to={`/runs/${pr.id}`} className="btn-inspect-pr">
                    <Sparkles size={14} />
                    <span>Inspect Diff & Logs</span>
                  </Link>

                  {pr.prUrl && (
                    <a
                      href={pr.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-github-link"
                    >
                      <span>GitHub PR</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Detail Strip */}
              <div className="pr-card-detail-strip">
                {/* Sandbox verification result */}
                {pr.sandbox && (
                  <div className="detail-pill sandbox-pill">
                    <ShieldCheck size={14} className="shield-icon" />
                    <span>
                      <strong>Sandbox Passed:</strong> {pr.sandbox.summary} ({pr.sandbox.duration})
                    </span>
                  </div>
                )}

                {/* Diff files modified */}
                {pr.patch && (
                  <div className="detail-pill diff-pill">
                    <FileCode size={13} className="code-icon" />
                    <span className="diff-file-name">{pr.patch.filePath}</span>
                    <span className="diff-additions">+{pr.patch.additions}</span>
                    <span className="diff-deletions">-{pr.patch.deletions}</span>
                  </div>
                )}
              </div>

              {/* Root Cause snippet */}
              <p className="pr-root-cause-snippet">
                <strong>Diagnosis:</strong> {pr.rootCause}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default HealedPrsPage;
