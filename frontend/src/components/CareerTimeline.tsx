import React from 'react';
import { GraduationCap, Briefcase, Rocket } from 'lucide-react';

export const CareerTimeline: React.FC = () => {
  const steps = [
    {
      title: 'Computer Engineering Student',
      place: 'Ain Shams University',
      date: 'Present',
      icon: <GraduationCap className="w-4 h-4 text-aws-orange" />,
      desc: 'Focusing on distributed systems, Linux kernel fundamentals, network protocols, and software design.',
    },
    {
      title: 'DevOps & Network Engineering Training',
      place: 'National Telecommunication Institute (NTI)',
      date: '2026',
      icon: <Briefcase className="w-4 h-4 text-cyan-400" />,
      desc: 'Hands-on practical training covering Cisco switching, routing security, Linux system administration, and automation.',
    },
    {
      title: 'Cloud & Infrastructure Engineering Internship',
      place: 'Telecom & Cloud Enterprise',
      date: '2026',
      icon: <Rocket className="w-4 h-4 text-emerald-400" />,
      desc: 'Participating in practical internship programs to design CI/CD pipelines and provision AWS serverless infrastructures.',
    },
  ];

  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 my-8 font-sans">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Rocket className="text-aws-orange w-5 h-5" /> Engineering Journey & Milestones
        </h2>
        <p className="text-xs text-gray-400">Academic background, specialized certifications, and practical engineering milestones.</p>
      </div>

      <div className="space-y-6 relative border-l border-gray-800 ml-3 pl-6">
        {steps.map((st, idx) => (
          <div key={idx} className="relative">
            <div className="absolute -left-[35px] bg-gray-950 border border-gray-800 p-1.5 rounded-full">
              {st.icon}
            </div>
            <div className="bg-gray-950 p-4 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-sm font-bold text-white">{st.title}</h3>
                <span className="text-[10px] font-mono text-aws-orange bg-aws-orange/10 px-2 py-0.5 rounded border border-aws-orange/20">
                  {st.date}
                </span>
              </div>
              <p className="text-xs text-cyan-400 font-mono mb-2">{st.place}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{st.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};