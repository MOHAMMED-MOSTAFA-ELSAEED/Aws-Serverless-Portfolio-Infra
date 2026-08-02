import React, { useState, useRef, useEffect } from 'react';
import { useTerminal } from '../hooks/useTerminal';
import { Terminal as TerminalIcon, ShieldCheck, Cpu } from 'lucide-react';

export const Terminal: React.FC = () => {
  const { logs, executeCommand } = useTerminal();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const terminalContainerRef = useRef<HTMLDivElement>(null);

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
    <div className="bg-terminal-bg border border-terminal-border rounded-xl shadow-2xl overflow-hidden font-mono text-sm">
      <div className="bg-gray-900 border-b border-terminal-border px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          <span className="text-xs text-gray-400 ml-2 flex items-center gap-1">
            <TerminalIcon className="w-3.5 h-3.5 text-aws-orange" /> mohammed@aws-cloudshell:~
          </span>
        </div>
        <div className="flex items-center space-x-3 text-xs text-gray-400">
          <span className="flex items-center gap-1 text-green-400">
            <ShieldCheck className="w-3.5 h-3.5" /> SecOps Guard Active
          </span>
          <span className="hidden sm:flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-blue-400" /> ARM64 / Graviton
          </span>
        </div>
      </div>

      <div className="p-4 h-80 overflow-y-auto space-y-2">
        {logs.map((log) => (
          <div key={log.id}>
            {log.type === 'input' && (
              <div className="flex items-center text-aws-orange">
                <span className="text-gray-500 mr-2">mmo@cloudshell:~$</span>
                <span className="text-white font-semibold">{log.content}</span>
              </div>
            )}
            {log.type === 'output' && (
              <pre className="text-gray-300 whitespace-pre-wrap pl-4 border-l-2 border-aws-orange/30 font-sans sm:font-mono text-xs leading-relaxed">
                {log.content}
              </pre>
            )}
            {log.type === 'system' && (
              <div className="text-gray-500 text-xs italic">{log.content}</div>
            )}
            {log.type === 'error' && (
              <div className="text-red-400 text-xs pl-4">{log.content}</div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="bg-gray-950 border-t border-terminal-border px-4 py-2.5 flex items-center">
        <span className="text-aws-orange font-bold mr-2 text-xs sm:text-sm">mmo@cloudshell:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'aws-status', 'skills'..."
          className="w-full bg-transparent text-white focus:outline-none font-mono text-sm placeholder-gray-600"
          autoFocus
        />
      </form>
    </div>
  );
};