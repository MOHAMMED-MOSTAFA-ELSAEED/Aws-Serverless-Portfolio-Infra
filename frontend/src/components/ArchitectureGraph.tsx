import React, { useEffect, useState } from 'react';
import { Globe, Shield, Zap, Database, ArrowRight, Server, CheckCircle2, Loader2 } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || '';

export const ArchitectureGraph: React.FC = () => {
  const [cost, setCost] = useState<string>('$0.00');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLiveCost = async () => {
      try {
        if (API_BASE_URL) {
          const res = await fetch(`${API_BASE_URL}/telemetry`);
          const data = await res.json();
          // 👇 التعديل هنا: خليناها monthly_opex المطابقة للباك إند
          if (data.monthly_opex) {
            setCost(data.monthly_opex);
          }
        } else {
          // Simulation delay for local dev
          await new Promise((r) => setTimeout(r, 800));
          setCost('$0.00');
        }
      } catch (err) {
        console.error('Failed to fetch live AWS cost metrics:', err);
        setCost('$0.00');
      } finally {
        setLoading(false);
      }
    };

    fetchLiveCost();
  }, []);

  const nodes = [
    {
      title: '1. Edge & DNS',
      tech: 'Cloudflare + SSL',
      desc: 'DDoS mitigation, Edge Caching, and zero-cost DNS routing.',
      icon: Globe,
      color: 'text-orange-400',
    },
    {
      title: '2. CDN & Web Root',
      tech: 'AWS S3 + CloudFront (OAC)',
      desc: 'Private bucket origin with Origin Access Control hardening.',
      icon: Shield,
      color: 'text-amber-500',
    },
    {
      title: '3. Serverless API',
      tech: 'AWS API Gateway + Lambda',
      desc: 'Event-driven backend executing Python micro-handlers.',
      icon: Zap,
      color: 'text-yellow-400',
    },
    {
      title: '4. Storage & SES',
      tech: 'DynamoDB + Amazon SES',
      desc: 'NoSQL persistent message queue & instant alert triggers.',
      icon: Database,
      color: 'text-blue-400',
    },
  ];

  return (
    <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 md:p-8 backdrop-blur">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-gray-800 gap-4">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2 text-white">
            <Server className="text-aws-orange w-5 h-5" /> Live Production Infrastructure Topology
          </h3>
          <p className="text-xs text-gray-400 mt-1">Fully provisioned via Terraform with FinOps Cost Optimization.</p>
        </div>

        {/* Live AWS Cost Badge */}
        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 px-3.5 py-1.5 rounded-full text-xs font-mono">
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-aws-orange" />
              <span>Querying AWS Cost Explorer...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
              <span>Monthly OpEx: <strong className="text-white">{cost}</strong> / mo</span>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-1" title="Live AWS API Connection"></span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          return (
            <div key={idx} className="relative group">
              <div className="bg-gray-950 border border-gray-800 hover:border-aws-orange/50 transition-all rounded-xl p-5 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Icon className={`w-8 h-8 ${node.color}`} />
                    <span className="text-[10px] font-mono text-gray-500 bg-gray-900 px-2 py-0.5 rounded border border-gray-800">
                      STEP 0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-gray-100">{node.title}</h4>
                  <p className="text-xs font-mono text-aws-orange mt-0.5">{node.tech}</p>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">{node.desc}</p>
                </div>
              </div>

              {idx < nodes.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-gray-600">
                  <ArrowRight className="w-5 h-5 text-gray-700 group-hover:text-aws-orange transition-colors" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};