import React, { useState } from 'react';
import { Network, Copy, Check, Server } from 'lucide-react';

export const VpcSubnetCalculator: React.FC = () => {
  const [cidr, setCidr] = useState('10.0.0.0/16');
  const [copied, setCopied] = useState(false);

  // حساب النطاقات تلقائياً
  const baseIp = cidr.split('/')[0] || '10.0.0.0';
  const octets = baseIp.split('.');
  const prefix = `${octets[0]}.${octets[1]}`;

  const publicSubnetA = `${prefix}.1.0/24`;
  const publicSubnetB = `${prefix}.2.0/24`;
  const privateSubnetA = `${prefix}.10.0/24`;
  const privateSubnetB = `${prefix}.20.0/24`;

  const terraformCode = `resource "aws_vpc" "main" {
  cidr_block           = "${cidr}"
  enable_dns_hostnames = true
}

resource "aws_subnet" "public_a" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "${publicSubnetA}"
  availability_zone = "eu-north-1a"
}

resource "aws_subnet" "private_a" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "${privateSubnetA}"
  availability_zone = "eu-north-1a"
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(terraformCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Network className="text-cyan-400 w-5 h-5" /> AWS VPC Subnetting & HCL Code Generator
          </h2>
          <p className="text-xs text-gray-400">Calculate subnet CIDRs for Multi-AZ setups and export Terraform code.</p>
        </div>

        <div className="flex items-center gap-2 bg-gray-950 p-1.5 rounded-xl border border-gray-800">
          <span className="text-xs text-gray-400 font-mono pl-2">CIDR:</span>
          <select
            value={cidr}
            onChange={(e) => setCidr(e.target.value)}
            className="bg-gray-900 text-aws-orange font-mono text-xs font-bold rounded-lg px-2 py-1 outline-none border border-gray-800"
          >
            <option value="10.0.0.0/16">10.0.0.0/16 (65,536 IPs)</option>
            <option value="172.16.0.0/16">172.16.0.0/16 (65,536 IPs)</option>
            <option value="192.168.0.0/16">192.168.0.0/16 (65,536 IPs)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
        {/* Calculated Ranges */}
        <div className="space-y-3 bg-gray-950 p-4 rounded-xl border border-gray-800">
          <div className="text-gray-500 text-[10px] uppercase border-b border-gray-800 pb-2">Subnet Allocation Plan</div>

          <div className="p-2.5 bg-gray-900/80 rounded-lg border border-cyan-500/20">
            <div className="flex justify-between text-cyan-400 font-bold mb-1">
              <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5" /> Public Subnet A (AZ 1)</span>
              <span>{publicSubnetA}</span>
            </div>
            <span className="text-[10px] text-gray-400">For ALB & Internet Gateways (251 usable IPs)</span>
          </div>

          <div className="p-2.5 bg-gray-900/80 rounded-lg border border-cyan-500/20">
            <div className="flex justify-between text-cyan-400 font-bold mb-1">
              <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5" /> Public Subnet B (AZ 2)</span>
              <span>{publicSubnetB}</span>
            </div>
            <span className="text-[10px] text-gray-400">High Availability Fallback Range</span>
          </div>

          <div className="p-2.5 bg-gray-900/80 rounded-lg border border-purple-500/20">
            <div className="flex justify-between text-purple-400 font-bold mb-1">
              <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5" /> Private Subnet A (AZ 1)</span>
              <span>{privateSubnetA}</span>
            </div>
            <span className="text-[10px] text-gray-400">For EC2 / EKS Workloads behind NAT</span>
          </div>

          <div className="p-2.5 bg-gray-900/80 rounded-lg border border-purple-500/20">
            <div className="flex justify-between text-purple-400 font-bold mb-1">
              <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5" /> Private Subnet B (AZ 2)</span>
              <span>{privateSubnetB}</span>
            </div>
            <span className="text-[10px] text-gray-400">Isolated Database / Backend Range</span>
          </div>
        </div>

        {/* Generated Terraform Code */}
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-gray-500 text-[10px] uppercase border-b border-gray-800 pb-2 mb-3">
              <span>vpc.tf Snippet</span>
              <button
                onClick={handleCopy}
                className="text-aws-orange hover:text-amber-400 flex items-center gap-1 transition"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
            </div>
            <pre className="text-gray-300 text-[11px] leading-relaxed overflow-x-auto p-2 bg-gray-900/40 rounded border border-gray-800">
              {terraformCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};