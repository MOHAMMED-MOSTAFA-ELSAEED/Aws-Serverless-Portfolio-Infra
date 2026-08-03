import React from 'react';
import { GitBranch, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';

export const SecOpsBadges: React.FC = () => {
  return (
    <div className="w-full bg-gray-900/40 border border-gray-800 rounded-xl p-4 my-6 font-mono text-xs">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-gray-300">
          <GitBranch className="w-4 h-4 text-aws-orange" />
          <span className="font-bold text-white">Live Pipeline Status:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Checkov IaC: PASSED
          </span>
          <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2.5 py-1 rounded-md flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" /> Vulnerabilities: 0
          </span>
          <span className="bg-gray-800 border border-gray-700 text-gray-400 px-2.5 py-1 rounded-md flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Auto-Synced: Stockholm
          </span>
        </div>
      </div>
    </div>
  );
};