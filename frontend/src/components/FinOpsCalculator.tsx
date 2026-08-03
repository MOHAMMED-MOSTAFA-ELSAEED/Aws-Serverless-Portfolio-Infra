import React, { useState } from 'react';
import { Calculator, DollarSign, Cpu, HardDrive, Network, MemoryStick } from 'lucide-react';

export const FinOpsCalculator: React.FC = () => {
  const [requests, setRequests] = useState<number>(1000000); // 1M requests
  const [executionTimeMs, setExecutionTimeMs] = useState<number>(50); // 50ms
  const [memoryMb, setMemoryMb] = useState<number>(128); // 128MB
  const [storageGb, setStorageGb] = useState<number>(5); // 5GB S3
  const [bandwidthGb, setBandwidthGb] = useState<number>(10); // 10GB Traffic

  // أرقام التسعير الرسمية لـ AWS (Stockholm Region - eu-north-1)
  const lambdaRequestPrice = 0.0000002; // $0.20 per 1M requests
  const lambdaGbSecondPrice = 0.0000166667; // $0.0000166667 per GB-second
  const s3StoragePrice = 0.023; // $0.023 per GB/month
  const cloudFrontPrice = 0.085; // $0.085 per GB/month

  // حساب الحسبة التقديرية
  const totalGbSeconds = (requests * (executionTimeMs / 1000) * (memoryMb / 1024));
  const lambdaComputeCost = totalGbSeconds * lambdaGbSecondPrice;
  const lambdaRequestCost = requests * lambdaRequestPrice;
  const totalLambdaCost = lambdaComputeCost + lambdaRequestCost;

  const s3Cost = storageGb * s3StoragePrice;
  const cdnCost = bandwidthGb * cloudFrontPrice;
  const totalMonthlyCost = totalLambdaCost + s3Cost + cdnCost;

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Calculator className="text-aws-orange w-5 h-5" /> AWS Serverless FinOps Estimator
          </h2>
          <p className="text-xs text-gray-400">Calculate real-time operational costs for serverless architectures.</p>
        </div>
        <div className="bg-aws-orange/10 border border-aws-orange/30 text-aws-orange px-3 py-1.5 rounded-xl flex items-center gap-1.5 font-mono text-sm font-bold">
          <DollarSign className="w-4 h-4" />
          <span>${totalMonthlyCost.toFixed(3)} / month</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
        {/* Input Sliders */}
        <div className="space-y-4 bg-gray-950/60 p-4 rounded-xl border border-gray-800/80">
          <div>
            <div className="flex justify-between text-gray-300 mb-1">
              <span className="flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-aws-orange" /> API Invocations:</span>
              <span className="text-aws-orange font-bold">{requests.toLocaleString()} /mo</span>
            </div>
            <input
              type="range"
              min="100000"
              max="10000000"
              step="100000"
              value={requests}
              onChange={(e) => setRequests(Number(e.target.value))}
              className="w-full accent-aws-orange bg-gray-800 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-gray-300 mb-1">
              <span>Lambda Execution Time:</span>
              <span className="text-aws-orange font-bold">{executionTimeMs} ms</span>
            </div>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={executionTimeMs}
              onChange={(e) => setExecutionTimeMs(Number(e.target.value))}
              className="w-full accent-aws-orange bg-gray-800 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-gray-300 mb-1">
              <span className="flex items-center gap-1"><MemoryStick className="w-3.5 h-3.5 text-purple-400" /> Lambda Memory:</span>
              <span className="text-purple-400 font-bold">{memoryMb} MB</span>
            </div>
            <input
              type="range"
              min="128"
              max="1024"
              step="128"
              value={memoryMb}
              onChange={(e) => setMemoryMb(Number(e.target.value))}
              className="w-full accent-purple-500 bg-gray-800 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-gray-300 mb-1">
              <span className="flex items-center gap-1"><HardDrive className="w-3.5 h-3.5 text-blue-400" /> S3 Static Storage:</span>
              <span className="text-blue-400 font-bold">{storageGb} GB</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              step="1"
              value={storageGb}
              onChange={(e) => setStorageGb(Number(e.target.value))}
              className="w-full accent-blue-500 bg-gray-800 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-gray-300 mb-1">
              <span className="flex items-center gap-1"><Network className="w-3.5 h-3.5 text-green-400" /> CloudFront Data Out:</span>
              <span className="text-green-400 font-bold">{bandwidthGb} GB</span>
            </div>
            <input
              type="range"
              min="1"
              max="200"
              step="5"
              value={bandwidthGb}
              onChange={(e) => setBandwidthGb(Number(e.target.value))}
              className="w-full accent-green-500 bg-gray-800 cursor-pointer"
            />
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="bg-gray-950/60 p-4 rounded-xl border border-gray-800/80 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="text-gray-400 font-bold uppercase text-[10px] tracking-wider border-b border-gray-800 pb-2">Monthly Cost Breakdown</h3>
            <div className="flex justify-between items-center text-gray-300">
              <span>AWS Lambda Compute:</span>
              <span className="text-white">${totalLambdaCost.toFixed(4)}</span>
            </div>
            <div className="flex justify-between items-center text-gray-300">
              <span>S3 Object Storage:</span>
              <span className="text-white">${s3Cost.toFixed(4)}</span>
            </div>
            <div className="flex justify-between items-center text-gray-300">
              <span>CloudFront Data Egress:</span>
              <span className="text-white">${cdnCost.toFixed(4)}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-800/80">
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-2.5 rounded-lg text-[11px] leading-relaxed">
              💡 <strong>FinOps Architecture Advantage:</strong> Under 1,000,000 requests/month, this entire infrastructure operates within the AWS Free Tier threshold ($0.00 / mo).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};