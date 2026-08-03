import React, { useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, RefreshCw, Zap } from 'lucide-react';

export const ChaosSimulator: React.FC = () => {
  const [status, setStatus] = useState<'HEALTHY' | 'FAILED' | 'HEALING' | 'RECOVERED'>('HEALTHY');
  const [logs, setLogs] = useState<string[]>(['[SYSTEM] Infrastructure running normally (100% Uptime).']);

  const triggerChaos = () => {
    setStatus('FAILED');
    setLogs((prev) => [
      `[CRITICAL] ${new Date().toLocaleTimeString()} - Simulated EC2/Lambda node crashed! High latency detected.`,
      ...prev,
    ]);

    // Step 2: CloudWatch Alert
    setTimeout(() => {
      setStatus('HEALING');
      setLogs((prev) => [
        `[EVENTBRIDGE] ${new Date().toLocaleTimeString()} - CloudWatch Alarm triggered rule: Auto-Remediate-Lambda.`,
        `[AWS LAMBDA] ${new Date().toLocaleTimeString()} - Executing self-healing automation script...`,
        ...prev,
      ]);
    }, 1500);

    // Step 3: Self-Healed
    setTimeout(() => {
      setStatus('RECOVERED');
      setLogs((prev) => [
        `[SUCCESS] ${new Date().toLocaleTimeString()} - Standby target group activated. Traffic rerouted successfully.`,
        ...prev,
      ]);
    }, 3500);
  };

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="text-amber-400 w-5 h-5" /> Chaos Engineering & Self-Healing Simulator
          </h2>
          <p className="text-xs text-gray-400">Test how EventBridge & Lambda auto-remediate failing cloud infrastructure.</p>
        </div>

        <button
          onClick={triggerChaos}
          disabled={status === 'HEALING'}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition ${
            status === 'HEALING'
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
              : 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          {status === 'HEALING' ? 'Remediating...' : 'Inject Chaos / Crash Node'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        {/* State Indicator */}
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
          <span className="text-gray-500 text-[10px] uppercase">Node Status</span>
          <div className="my-3">
            {status === 'HEALTHY' && (
              <span className="text-emerald-400 flex items-center gap-2 text-sm font-bold">
                <CheckCircle2 className="w-5 h-5" /> HEALTHY
              </span>
            )}
            {status === 'FAILED' && (
              <span className="text-rose-500 flex items-center gap-2 text-sm font-bold animate-pulse">
                <AlertTriangle className="w-5 h-5" /> CRITICAL_FAIL
              </span>
            )}
            {status === 'HEALING' && (
              <span className="text-amber-400 flex items-center gap-2 text-sm font-bold">
                <RefreshCw className="w-5 h-5 animate-spin" /> AUTO_HEALING
              </span>
            )}
            {status === 'RECOVERED' && (
              <span className="text-cyan-400 flex items-center gap-2 text-sm font-bold">
                <CheckCircle2 className="w-5 h-5" /> SELF_HEALED
              </span>
            )}
          </div>
          <span className="text-[10px] text-gray-500">Auto-recovery target: &lt; 3.5s</span>
        </div>

        {/* Telemetry Log Output */}
        <div className="md:col-span-2 bg-gray-950 p-4 rounded-xl border border-gray-800 h-40 overflow-y-auto space-y-2">
          <div className="text-gray-500 text-[10px] uppercase border-b border-gray-800 pb-1 flex items-center justify-between">
            <span>Event Logs</span>
            <Activity className="w-3 h-3 text-aws-orange" />
          </div>
          {logs.map((log, idx) => (
            <div
              key={idx}
              className={`leading-relaxed text-[11px] ${
                log.includes('CRITICAL')
                  ? 'text-rose-400'
                  : log.includes('EVENTBRIDGE') || log.includes('LAMBDA')
                  ? 'text-amber-300'
                  : log.includes('SUCCESS')
                  ? 'text-cyan-300'
                  : 'text-gray-400'
              }`}
            >
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};