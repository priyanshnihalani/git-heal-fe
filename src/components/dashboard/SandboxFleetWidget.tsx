import React from 'react';
import { Server, Terminal } from 'lucide-react';
import './SandboxFleetWidget.css';

interface WorkerNode {
  id: string;
  name: string;
  runtime: string;
  status: 'active' | 'idle';
  currentTask: string;
}

const FLEET_NODES: WorkerNode[] = [
  {
    id: 'sbx-01',
    name: 'Worker Node 01',
    runtime: 'Node 20 / Docker v2.4',
    status: 'idle',
    currentTask: 'Idle & Armed for webhook ingestion',
  },
  {
    id: 'sbx-02',
    name: 'Worker Node 02',
    runtime: 'Python 3.11 / Pytest',
    status: 'idle',
    currentTask: 'Idle & Armed for sandbox regression test',
  },
  {
    id: 'sbx-03',
    name: 'Worker Node 03',
    runtime: 'Go 1.22 / Testify',
    status: 'idle',
    currentTask: 'Idle & Armed for build verification',
  },
];

export const SandboxFleetWidget: React.FC = () => {
  return (
    <div className="sandbox-fleet-widget-card">
      <div className="fleet-widget-header">
        <div className="fleet-title-wrap">
          <Server size={16} className="fleet-icon" />
          <h4 className="fleet-title">Docker Sandbox Fleet</h4>
        </div>
        <span className="fleet-status-pill">
          <span className="fleet-pulse-dot" />
          <span>3 Nodes Armed</span>
        </span>
      </div>

      <div className="fleet-nodes-list">
        {FLEET_NODES.map((node) => (
          <div key={node.id} className="fleet-node-item">
            <div className="node-icon-frame">
              <Terminal size={13} />
            </div>

            <div className="node-info-col">
              <div className="node-headline">
                <span className="node-name">{node.name}</span>
                <span className="node-runtime font-mono">{node.runtime}</span>
              </div>
              <span className="node-task-desc">{node.currentTask}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SandboxFleetWidget;
