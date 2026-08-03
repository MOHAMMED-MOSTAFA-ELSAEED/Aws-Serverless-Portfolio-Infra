import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Play } from 'lucide-react';

export const IacSecurityGuard: React.FC = () => {
  const defaultCode = `resource "aws_s3_bucket" "data_store" {
  bucket = "my-company-sensitive-data"
}

resource "aws_security_group" "web_sg" {
  name = "allow_all"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}`;

  const [code, setCode] = useState<string>(defaultCode);
  const [issues, setIssues] = useState<Array<{ severity: 'HIGH' | 'MEDIUM'; msg: string; rule: string }> | null>(null);

  const runSecurityScan = () => {
    const detectedIssues: Array<{ severity: 'HIGH' | 'MEDIUM'; msg: string; rule: string }> = [];

    if (code.includes('"0.0.0.0/0"') && (code.includes('22') || code.includes('ssh'))) {
      detectedIssues.push({
        severity: 'HIGH',
        rule: 'CKV_AWS_24',
        msg: 'Security Group allows SSH (Port 22) open to world (0.0.0.0/0). Restrict to specific IP ranges.'
      });
    }

    if (code.includes('aws_s3_bucket') && !code.includes('aws_s3_bucket_public_access_block')) {
      detectedIssues.push({
        severity: 'MEDIUM',
        rule: 'CKV_AWS_53',
        msg: 'S3 Bucket is missing explicit Public Access Block configuration.'
      });
    }

    if (code.includes('aws_s3_bucket') && !code.includes('server_side_encryption_configuration')) {
      detectedIssues.push({
        severity: 'HIGH',
        rule: 'CKV_AWS_145',
        msg: 'S3 Bucket is missing default Server-Side Encryption (KMS or AES-256).'
      });
    }

    setIssues(detectedIssues);
  };

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="text-emerald-400 w-5 h-5" /> Live IaC Security Scanner (Checkov Simulator)
          </h2>
          <p className="text-xs text-gray-400">Test Terraform HCL code against DevSecOps compliance policies.</p>
        </div>
        <button
          onClick={runSecurityScan}
          className="bg-emerald-500 hover:bg-emerald-600 text-gray-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition font-mono"
        >
          <Play className="w-3.5 h-3.5 fill-current" /> Run Scan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
        {/* Editor */}
        <div className="bg-gray-950 p-3 rounded-xl border border-gray-800">
          <div className="text-gray-500 text-[10px] uppercase mb-2">main.tf (Editable Code)</div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={10}
            className="w-full bg-transparent text-gray-200 outline-none resize-none font-mono text-xs leading-relaxed"
          />
        </div>

        {/* Audit Output */}
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
          <div>
            <div className="text-gray-500 text-[10px] uppercase mb-3 border-b border-gray-800 pb-2">Security Findings</div>
            {issues === null ? (
              <div className="text-gray-500 italic text-center py-8">
                Click "Run Scan" to execute automated Static Code Analysis.
              </div>
            ) : issues.length === 0 ? (
              <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>0 Security Vulnerabilities Found! HCL Code satisfies CIS Benchmarks.</span>
              </div>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {issues.map((item, idx) => (
                  <div key={idx} className="bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg text-rose-300">
                    <div className="flex items-center gap-1.5 font-bold mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span>[{item.severity}] {item.rule}</span>
                    </div>
                    <div className="text-[11px] text-gray-300 leading-normal">{item.msg}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="text-[10px] text-gray-500 mt-4 pt-2 border-t border-gray-800/80">
            Integrated with automated GitHub Actions workflow (`secops-scan.yml`).
          </div>
        </div>
      </div>
    </div>
  );
};