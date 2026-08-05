import React, { useState } from 'react';
import { GitCommit, RefreshCw, Layers, CheckCircle } from 'lucide-react';

export const GitOpsSimulator: React.FC = () => {
  const [syncStatus, setSyncStatus] = useState<'OUT_OF_SYNC' | 'SYNCING' | 'SYNCED'>('OUT_OF_SYNC');
  const [podCount, setPodCount] = useState(2);

  const triggerGitOpsSync = () => {
    setSyncStatus('SYNCING');
    setTimeout(() => {
      setPodCount(4);
      setSyncStatus('SYNCED');
    }, 2500);
  };

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="text-cyan-400 w-5 h-5" /> Kubernetes & ArgoCD GitOps Live Simulator
          </h2>
          <p className="text-xs text-gray-400">Simulate declarative state synchronization from GitHub to AWS EKS Cluster.</p>
        </div>

        <button
          onClick={triggerGitOpsSync}
          disabled={syncStatus === 'SYNCING'}
          className="bg-cyan-500 hover:bg-cyan-600 text-gray-950 font-mono text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition"
        >
          <GitCommit className="w-4 h-4" />
          {syncStatus === 'SYNCING' ? 'Syncing ArgoCD...' : 'Push Git Commit (Scale to 4 Pods)'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        {/* ArgoCD Controller Card */}
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
          <span className="text-gray-500 text-[10px] uppercase">ArgoCD Sync Engine</span>
          <div className="my-3">
            {syncStatus === 'OUT_OF_SYNC' && (
              <span className="text-amber-400 flex items-center gap-1.5 font-bold">
                <RefreshCw className="w-4 h-4" /> OutOfSync (Target: 4 Pods)
              </span>
            )}
            {syncStatus === 'SYNCING' && (
              <span className="text-cyan-400 flex items-center gap-1.5 font-bold animate-pulse">
                <RefreshCw className="w-4 h-4 animate-spin" /> Syncing Manifests...
              </span>
            )}
            {syncStatus === 'SYNCED' && (
              <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                <CheckCircle className="w-4 h-4" /> Healthy & Synced
              </span>
            )}
          </div>
          <span className="text-[10px] text-gray-500">Repository: main/k8s-manifests</span>
        </div>

        {/* EKS Pod Matrix */}
        <div className="md:col-span-2 bg-gray-950 p-4 rounded-xl border border-gray-800">
          <span className="text-gray-500 text-[10px] uppercase block mb-3">AWS EKS Active Pod Replicas ({podCount})</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Array.from({ length: podCount }).map((_, i) => (
              <div key={i} className="p-3 bg-gray-900 border border-cyan-500/30 rounded-lg text-center">
                <span className="text-cyan-400 font-bold text-[11px] block">app-pod-v{i + 1}</span>
                <span className="text-[9px] text-emerald-400 font-mono">Running (0 Restarts)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};