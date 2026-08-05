import React, { useState } from 'react';
import { Award, CheckCircle, Shield } from 'lucide-react';

export const CertificationsMatrix: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  const certs = [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      status: 'VERIFIED',
      date: '2026',
      badgeColor: 'text-aws-orange border-aws-orange/30 bg-aws-orange/10',
      skills: ['AWS Core Services', 'Cloud Security', 'FinOps & Billing', 'IAM & Policies'],
    },
    {
      title: 'RHCSA (Red Hat Certified System Administrator)',
      issuer: 'Red Hat',
      status: 'VERIFIED',
      date: '2026',
      badgeColor: 'text-red-400 border-red-500/30 bg-red-500/10',
      skills: ['Linux System Admin', 'Shell Scripting', 'Storage & LVM', 'Security Hardening'],
    },
    {
      title: 'CCNA (Cisco Certified Network Associate)',
      issuer: 'Cisco Systems',
      status: 'VERIFIED',
      date: '2026',
      badgeColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      skills: ['IPv4/IPv6 Subnetting', 'Routing Protocols', 'VLANs & Trunking', 'Network Security'],
    },
    {
      title: 'AWS Solutions Architect - Associate',
      issuer: 'Amazon Web Services',
      status: 'IN_PROGRESS',
      date: 'Targeting 2026',
      badgeColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      skills: ['High Availability', 'Disaster Recovery', 'Multi-Tier Architectures', 'Cost Optimization'],
    },
  ];

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Award className="text-aws-orange w-5 h-5" /> Validated Certifications & Technical Matrix
        </h2>
        <p className="text-xs text-gray-400">Industry-standard credentials validating cloud, sysadmin, and networking mastery.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {certs.map((cert, idx) => (
          <div key={idx} className="bg-gray-950 p-5 rounded-xl border border-gray-800 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${cert.badgeColor}`}>
                  {cert.status}
                </span>
                <span className="text-gray-500 font-mono text-[10px]">{cert.date}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{cert.title}</h3>
              <p className="text-gray-400 text-xs mb-3">{cert.issuer}</p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {cert.skills.map((sk, sIdx) => (
                  <span key={sIdx} className="bg-gray-900 text-gray-300 text-[10px] font-mono px-2 py-0.5 rounded border border-gray-800 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-aws-orange" /> {sk}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedCert(selectedCert === idx ? null : idx)}
              className="text-aws-orange font-mono text-xs hover:underline flex items-center gap-1 mt-2 w-fit"
            >
              <Shield className="w-3.5 h-3.5" />
              {selectedCert === idx ? 'Hide Verification Details' : 'View Credential Scope'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};