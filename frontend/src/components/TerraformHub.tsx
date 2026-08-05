import React, { useState } from 'react';
import { Code, Copy, Check } from 'lucide-react';

export const TerraformHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'s3' | 'eks' | 'vpc'>('s3');
  const [copied, setCopied] = useState(false);

  const snippets = {
    s3: `# Production Secure AWS S3 Bucket Module
resource "aws_s3_bucket" "secure_store" {
  bucket        = "production-data-vault-prod"
  force_destroy = false
}

resource "aws_s3_bucket_server_side_encryption_configuration" "kms_enc" {
  bucket = aws_s3_bucket.secure_store.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "aws:kms"
    }
  }
}`,
    eks: `# AWS EKS Cluster Provisioning Module
module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  cluster_name    = "devsecops-production-cluster"
  cluster_version = "1.30"
  
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  eks_managed_node_groups = {
    general = {
      min_size     = 2
      max_size     = 5
      desired_size = 2
      instance_types = ["t3.medium"]
    }
  }
}`,
    vpc: `# Multi-AZ High Availability VPC Module
module "vpc" {
  source = "terraform-aws-modules/vpc/aws"

  name = "production-vpc"
  cidr = "10.0.0.0/16"

  azs             = ["eu-north-1a", "eu-north-1b"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = true
}`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Code className="text-aws-orange w-5 h-5" /> Enterprise Terraform HCL Code Hub
          </h2>
          <p className="text-xs text-gray-400">Hardened, battle-tested Infrastructure as Code snippets ready for deployment.</p>
        </div>

        <button
          onClick={handleCopy}
          className="text-aws-orange hover:text-amber-400 font-mono text-xs flex items-center gap-1 bg-gray-950 px-3 py-1.5 rounded-lg border border-gray-800"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied HCL!' : 'Copy Code'}
        </button>
      </div>

      <div className="flex gap-2 mb-4 border-b border-gray-800 pb-2">
        <button
          onClick={() => setActiveTab('s3')}
          className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
            activeTab === 's3' ? 'bg-aws-orange text-gray-950' : 'text-gray-400 hover:text-white'
          }`}
        >
          s3_secure.tf
        </button>
        <button
          onClick={() => setActiveTab('eks')}
          className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
            activeTab === 'eks' ? 'bg-aws-orange text-gray-950' : 'text-gray-400 hover:text-white'
          }`}
        >
          eks_cluster.tf
        </button>
        <button
          onClick={() => setActiveTab('vpc')}
          className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
            activeTab === 'vpc' ? 'bg-aws-orange text-gray-950' : 'text-gray-400 hover:text-white'
          }`}
        >
          ha_vpc.tf
        </button>
      </div>

      <pre className="bg-gray-950 p-4 rounded-xl border border-gray-800 font-mono text-[11px] text-gray-300 overflow-x-auto leading-relaxed">
        {snippets[activeTab]}
      </pre>
    </div>
  );
};