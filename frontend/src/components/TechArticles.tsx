import React, { useState } from 'react';
import { BookOpen, ArrowUpRight, ShieldCheck, Cpu } from 'lucide-react';

export const TechArticles: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  const articles = [
    {
      title: 'Building a Zero-Cost Serverless Portfolio on AWS',
      tag: 'FINOPS & ARCHITECTURE',
      icon: <Cpu className="w-4 h-4 text-aws-orange shrink-0" />,
      readTime: '4 min read',
      summary: 'How I engineered a highly accessible portfolio using S3, CloudFront OAC, API Gateway, and Lambda while keeping operational expenses strictly at $0.00/mo.',
      content: `Key Architecture Decisions:
1. Static Site Hosting: Hosted on S3 with Block Public Access enabled. CloudFront accesses content exclusively via Origin Access Control (OAC).
2. Serverless Backend: API Gateway triggers Python Lambda functions with Graviton2 (ARM64) architecture to maximize price-performance.
3. Automation: Provisioned 100% through Terraform IaC modules with automated state locks.`,
    },
    {
      title: 'Hardening CI/CD Pipelines with Checkov & Trivy',
      tag: 'DEVSECOPS SECURITY',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />,
      readTime: '6 min read',
      summary: 'A deep dive into shifted-left security gates. Preventing misconfigured Terraform code and vulnerable container images from reaching production.',
      content: `Pipeline Security Flow:
1. Static Analysis: Checkov scans Terraform code for CIS benchmarks (e.g., public S3 buckets, unencrypted EBS).
2. Container Scanning: Trivy analyzes base layers for CVEs before pushing to Amazon ECR.
3. Fail-Safe Actions: If CRITICAL vulnerabilities exist, GitHub Actions automatically halts deployment.`,
    },
  ];

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="text-aws-orange w-5 h-5" /> Architecture Deep-Dives & Articles
        </h2>
        <p className="text-xs text-gray-400">Technical write-ups detailing real-world cloud engineering trade-offs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
        {articles.map((art, idx) => (
          <div key={idx} className="bg-gray-950 p-5 rounded-xl border border-gray-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-aws-orange bg-aws-orange/10 px-2 py-0.5 rounded border border-aws-orange/20 flex items-center gap-1.5">
                  {art.icon}
                  {art.tag}
                </span>
                <span className="text-gray-500 text-[10px] font-mono">{art.readTime}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-2">{art.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-4">{art.summary}</p>

              {activeArticle === idx && (
                <div className="mt-3 p-3 bg-gray-900/90 rounded-lg border border-gray-800 font-mono text-[11px] text-gray-300 leading-relaxed whitespace-pre-line">
                  {art.content}
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveArticle(activeArticle === idx ? null : idx)}
              className="mt-4 text-aws-orange font-mono text-xs hover:underline flex items-center gap-1 w-fit"
            >
              {activeArticle === idx ? 'Close Article' : 'Read Full Deep-Dive'} <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};