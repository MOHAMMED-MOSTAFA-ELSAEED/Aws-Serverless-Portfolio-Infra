import React, { useState, useRef, useEffect } from 'react';
import { useTerminal } from '../hooks/useTerminal';
import { Terminal as TerminalIcon, ShieldCheck, Cpu } from 'lucide-react';

export const Terminal: React.FC = () => {
  const { logs, executeCommand } = useTerminal();
  const [input, setInput] = useState('');
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new logs
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput('');
  };

  return (
    <div className="bg-terminal-bg border border-terminal-border rounded-xl shadow-2xl overflow-hidden font-mono text-sm w-full">
      {/* Header Bar */}
      <div className="bg-gray-900 border-b border-terminal-border px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80"></div>
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80"></div>
          <span className="text-[11px] sm:text-xs text-gray-400 ml-1.5 sm:ml-2 flex items-center gap-1 font-mono truncate max-w-[160px] sm:max-w-none">
            <TerminalIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-aws-orange shrink-0" /> mohammed@aws-cloudshell:~
          </span>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-xs text-gray-400">
          <span className="flex items-center gap-1 text-green-400">
            <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" /> <span className="hidden xs:inline">SecOps Guard Active</span>
          </span>
          <span className="hidden sm:flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-blue-400 shrink-0" /> ARM64 / Graviton
          </span>
        </div>
      </div>

      {/* Logs View Container with Correct Ref & Responsive Overflow */}
      <div ref={terminalContainerRef} className="p-3 sm:p-4 h-72 sm:h-80 overflow-y-auto space-y-2.5">
        {logs.map((log) => (
          <div key={log.id} className="text-xs sm:text-sm">
            {log.type === 'input' && (
              <div className="flex items-start sm:items-center text-aws-orange flex-wrap">
                <span className="text-gray-500 mr-2 shrink-0">mmo@cloudshell:~$</span>
                <span className="text-white font-semibold break-all">{log.content}</span>
              </div>
            )}
            
            {log.type === 'output' && (
              <div className="w-full overflow-x-auto my-1 rounded bg-black/30 p-2 border-l-2 border-aws-orange/50">
                <pre className="text-gray-300 font-mono text-[11px] sm:text-xs leading-relaxed whitespace-pre inline-block min-w-full">
                  {log.content}
                </pre>
              </div>
            )}

            {log.type === 'system' && (
              <div className="text-gray-500 text-[11px] sm:text-xs italic break-words">{log.content}</div>
            )}

            {log.type === 'error' && (
              <div className="text-red-400 text-[11px] sm:text-xs pl-2 border-l-2 border-red-500/50 break-words">{log.content}</div>
            )}
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="bg-gray-950 border-t border-terminal-border px-3 sm:px-4 py-2 sm:py-2.5 flex items-center">
        <span className="text-aws-orange font-bold mr-2 text-xs sm:text-sm shrink-0 whitespace-nowrap">mmo@cloudshell:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'aws-status', 'skills'..."
          className="w-full bg-transparent text-white focus:outline-none font-mono text-xs sm:text-sm placeholder-gray-600 min-w-0"
          autoFocus
        />
      </form>
    </div>
  );
};