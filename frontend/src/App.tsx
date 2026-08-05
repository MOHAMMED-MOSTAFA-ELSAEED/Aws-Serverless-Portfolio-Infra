import { useState, useEffect } from 'react';
import { Terminal } from './components/Terminal';
import { ArchitectureGraph } from './components/ArchitectureGraph';
import { ContactForm } from './components/ContactForm';
import { FinOpsCalculator } from './components/FinOpsCalculator';
import { IacSecurityGuard } from './components/IacSecurityGuard';
import { SecOpsBadges } from './components/SecOpsBadges';
import { ChaosSimulator } from './components/ChaosSimulator';
import { VpcSubnetCalculator } from './components/VpcSubnetCalculator';
import { TechArticles } from './components/TechArticles';
import { CertificationsMatrix } from './components/CertificationsMatrix';
import { GitOpsSimulator } from './components/GitOpsSimulator';
import { TerraformHub } from './components/TerraformHub';
import { CareerTimeline } from './components/CareerTimeline';
import { 
  Cloud, 
  ShieldCheck, 
  Terminal as TerminalIcon, 
  GitBranch, 
  Award, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail,
  Boxes,
  Menu,
  X,
  Wrench
} from 'lucide-react';

export function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // إجبار المتصفح للبدء من أول الصفحة عند الـ Refresh
  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  const projects = [
    {
      title: 'DevSecOps Pipeline Gatekeeper',
      desc: 'Automated CI/CD security gate scanning code (SonarQube), container images (Trivy), and IaC configs (Checkov) with auto-rollback.',
      tags: ['GitHub Actions', 'Trivy', 'Checkov', 'Terraform', 'AWS Lambda'],
      metrics: '0 Critical Vulns Passed',
      githubUrl: 'https://github.com/MOHAMMED-MOSTAFA-ELSAEED/Automated-Gitops-Infrastructure-Pipeline',
    },
    {
      title: 'Self-Healing Cloud Infrastructure',
      desc: 'AWS multi-tier environment reacting to CloudWatch alerts using EventBridge and Lambda to auto-remediate failing nodes.',
      tags: ['AWS EC2', 'CloudWatch', 'EventBridge', 'Python', 'Terraform'],
      metrics: '99.99% Self-Healed Uptime',
      githubUrl: 'https://github.com/MOHAMMED-MOSTAFA-ELSAEED/Automated-Gitops-Infrastructure-Pipeline',
    },
    {
      title: 'EKS GitOps & Zero-Trust Vault Cluster',
      desc: 'Kubernetes microservices architecture synced via ArgoCD with runtime secret injection powered by HashiCorp Vault.',
      tags: ['Kubernetes', 'EKS', 'ArgoCD', 'Vault', 'Karpenter'],
      metrics: '60% AWS Cost Optimized',
      githubUrl: 'https://github.com/MOHAMMED-MOSTAFA-ELSAEED/Automated-Gitops-Infrastructure-Pipeline',
    },
  ];

  const certs = [
    'AWS Certified Cloud Practitioner',
    'RHCSA (Red Hat Certified System Administrator)',
    'CCNA (Cisco Certified Network Associate)',
    'AWS Solutions Architect - Associate (In Progress)',
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-aws-orange selection:text-gray-900 overflow-x-hidden">
      
      {/* Responsive Navigation Bar */}
      <nav className="border-b border-gray-800/80 bg-gray-950/90 backdrop-blur fixed w-full z-50 top-0">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex justify-between items-center">
          <span className="text-sm sm:text-base font-bold font-mono tracking-wider text-aws-orange flex items-center gap-2">
            <Cloud className="w-5 h-5" /> &lt;MohammedMostafa /&gt;
          </span>

          {/* Desktop Navigation */}
          <div className="space-x-6 hidden md:flex text-xs font-mono font-medium text-gray-400">
            <a href="#about" className="hover:text-aws-orange transition">/About</a>
            <a href="#terminal" className="hover:text-aws-orange transition">/CLI_Shell</a>
            <a href="#tools" className="hover:text-aws-orange transition">/Cloud_Tools</a>
            <a href="#projects" className="hover:text-aws-orange transition">/Projects</a>
            <a href="#architecture" className="hover:text-aws-orange transition">/Architecture</a>
            <a href="#contact" className="hover:text-aws-orange transition">/Contact</a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-400 hover:text-aws-orange focus:outline-none p-1"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gray-950/95 border-b border-gray-800 px-4 pt-2 pb-4 space-y-3 font-mono text-xs text-gray-300">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-aws-orange py-1">/About</a>
            <a href="#terminal" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-aws-orange py-1">/CLI_Shell</a>
            <a href="#tools" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-aws-orange py-1">/Cloud_Tools</a>
            <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-aws-orange py-1">/Projects</a>
            <a href="#architecture" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-aws-orange py-1">/Architecture</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block hover:text-aws-orange py-1">/Contact</a>
          </div>
        )}
      </nav>

      {/* About Section */}
      <section id="about" className="pt-28 sm:pt-32 pb-8 max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12">
          <div className="space-y-4 sm:space-y-5 max-w-2xl w-full">
            <div className="inline-flex items-center gap-2 bg-aws-orange/10 text-aws-orange px-3 py-1 rounded-full text-xs font-mono font-semibold border border-aws-orange/20">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> DevSecOps & Cloud Infrastructure
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
              Mohammed Mostafa
            </h1>

            <p className="text-base sm:text-lg text-gray-400 font-medium leading-relaxed">
              Computer Engineering Student & Aspiring Cloud Engineer specializing in <span className="text-white font-semibold">Infrastructure as Code</span>, <span className="text-white font-semibold">DevSecOps Automation</span>, and <span className="text-white font-semibold">AWS Serverless Systems</span>.
            </p>

            <div className="pt-2">
              <p className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-wider">Validated Credentials:</p>
              <div className="flex flex-wrap gap-2">
                {certs.map((cert, i) => (
                  <span key={i} className="bg-gray-900 border border-gray-800 text-gray-300 text-xs px-2.5 py-1 rounded-md flex items-center gap-1.5 font-mono">
                    <Award className="w-3.5 h-3.5 text-aws-orange shrink-0" /> {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4 pt-4">
              <a href="#contact" className="bg-aws-orange hover:bg-amber-600 text-gray-950 font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition shadow-lg shadow-aws-orange/10 text-xs sm:text-sm text-center">
                Get In Touch
              </a>
              <a href="#terminal" className="bg-gray-900 hover:bg-gray-800 text-white font-mono text-xs sm:text-sm font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-gray-800 transition flex items-center justify-center gap-2">
                <TerminalIcon className="w-4 h-4 text-aws-orange" /> Launch Terminal
              </a>
            </div>
          </div>

          {/* Side Status Card */}
          <div className="w-full md:w-80 bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <span className="text-gray-500">ENGINEER STATUS</span>
              <span className="text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Available
              </span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">CORE STACK</span>
              <span className="text-gray-300">AWS, Terraform, Linux, Docker, Python, GitHub Actions</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">UNIVERSITY</span>
              <span className="text-gray-300">Ain Shams University - Computer Engineering</span>
            </div>
            <div className="border-t border-gray-800 pt-3 flex items-center justify-around">
              <a href="https://github.com/MOHAMMED-MOSTAFA-ELSAEED" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-aws-orange transition p-1">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/mohammed-mostafa-elsaeed/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-aws-orange transition p-1">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:mohammed.mostafa.elsaeed@gmail.com" className="text-gray-400 hover:text-aws-orange transition p-1">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Certifications Matrix & Journey Timeline */}
        <CertificationsMatrix />
        <CareerTimeline />
      </section>

      {/* Interactive Cloud Shell */}
      <section id="terminal" className="py-8 sm:py-12 max-w-6xl mx-auto px-4">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <TerminalIcon className="text-aws-orange w-5 h-5 sm:w-6 sm:h-6" /> Interactive Cloud Shell
          </h2>
          <p className="text-xs text-gray-400">Query background, AWS state, and skill matrix in real-time.</p>
        </div>
        <Terminal />
      </section>

      {/* Interactive Cloud & DevSecOps Tools Section */}
      <section id="tools" className="py-8 sm:py-12 max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <Wrench className="text-aws-orange w-5 h-5 sm:w-6 sm:h-6" /> Live Interactive Cloud Tools & Architecture Deep-Dives
          </h2>
          <p className="text-xs text-gray-400">Explore real-time FinOps, IaC Scanning, GitOps, Code Snippets & Chaos Engineering.</p>
        </div>

        {/* 1. SecOps & Pipeline Badges */}
        <SecOpsBadges />

        {/* 2. FinOps Interactive Calculator */}
        <FinOpsCalculator />

        {/* 3. Live IaC Security Scanner */}
        <IacSecurityGuard />

        {/* 4. Chaos Engineering Simulator */}
        <ChaosSimulator />

        {/* 5. Subnetting & HCL Generator */}
        <VpcSubnetCalculator />

        {/* 6. Kubernetes & ArgoCD Simulator */}
        <GitOpsSimulator />

        {/* 7. Enterprise Terraform HCL Hub */}
        <TerraformHub />

        {/* 8. Architecture Deep-Dives */}
        <TechArticles />
      </section>

      {/* Architecture Graph */}
      <section id="architecture" className="py-8 sm:py-12 max-w-6xl mx-auto px-4">
        <ArchitectureGraph />
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-8 sm:py-12 max-w-6xl mx-auto px-4">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <Boxes className="text-aws-orange w-5 h-5 sm:w-6 sm:h-6" /> Highlighted DevOps Architecture Projects
          </h2>
          <p className="text-xs text-gray-400">Production-ready setups showcasing DevSecOps, IaC, and Resilience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="bg-gray-900/40 border border-gray-800 hover:border-aws-orange/40 transition rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-aws-orange bg-aws-orange/10 px-2 py-0.5 rounded border border-aws-orange/20">
                    {proj.metrics}
                  </span>
                  <GitBranch className="w-4 h-4 text-gray-600" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-white mb-2">{proj.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">{proj.desc}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-gray-950 text-gray-400 text-[10px] font-mono px-2 py-0.5 rounded border border-gray-800">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-aws-orange hover:underline flex items-center gap-1 cursor-pointer w-fit"
                >
                  View Architecture & Code <ExternalLink className="w-3 h-3" />
                </a>    
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-8 sm:py-12 max-w-3xl mx-auto px-4">
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-xs text-gray-500 font-mono space-y-2 px-4">
        <p>Built with React, TypeScript & Tailwind CSS • Infrastructure Provisioned via Terraform</p>
        <p className="text-gray-600">Hosted on AWS S3 + CloudFront (OAC) • DNS via Cloudflare Proxy</p>
      </footer>
    </div>
  );
}