import { useState, useCallback } from 'react';
import { TerminalLog } from '../types';

// API Gateway Endpoint الخاص بالمشروع
const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || '';

export const useTerminal = () => {
  const [logs, setLogs] = useState<TerminalLog[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'Mohammed Mostafa Cloud Shell v3.5.0-telemetry (x86_64-pc-linux-gnu)',
    },
    {
      id: 'init-2',
      type: 'system',
      content: 'Type "help" or "ls" to view commands. Live AWS telemetry hooks enabled.',
    },
  ]);

  const executeCommand = useCallback(async (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const inputLog: TerminalLog = { id: Date.now().toString(), type: 'input', content: cmd };
    
    if (trimmed === 'clear') {
      setLogs([]);
      return;
    }

    // إضافة سطر الـ Command لليستة الأول
    setLogs((prev) => [...prev, inputLog]);

    let responseContent = '';
    let responseType: TerminalLog['type'] = 'output';

    // الأوامر التي تحتاج Fetch حي من AWS Lambda
    if (trimmed === 'aws-status' || trimmed === 'metrics' || trimmed === 'htop') {
      // إظهار سطر التحميل اللحظي
      const loadingId = (Date.now() + 1).toString();
      setLogs((prev) => [
        ...prev,
        { id: loadingId, type: 'system', content: '⚡ [AWS BOTO3 SDK] Fetching real-time telemetry from eu-north-1...' }
      ]);

      try {
        if (API_BASE_URL) {
          // الاتصال الحي بـ AWS API Gateway
          const res = await fetch(`${API_BASE_URL}/telemetry`);
          const data = await res.json();

          // استخراج القيم الحقيقية من مخرج الـ Lambda API
          const opexCost = data.monthly_opex || '$0.00';
          const s3State = data.services?.s3_frontend ? `S3 Origin (${data.services.s3_frontend})` : 'S3 Bucket (ONLINE)';
          const apiGate = data.services?.api_gateway ? `HTTP Proxy (${data.services.api_gateway})` : 'ACTIVE';
          const lambdaState = data.services?.lambda_compute ? `Python 3.12 (${data.services.lambda_compute})` : 'READY';
          const dbState = data.services?.dynamodb ? `NoSQL (${data.services.dynamodb})` : 'PAY_PER_REQUEST';
          const region = data.region || 'eu-north-1';

          responseContent = `
┌─────────────────────────────────────────────────────────────────────────────┐
│                   LIVE AWS TELEMETRY (REAL-TIME METRICS)                    │
├─────────────────┬──────────────────────────────────────────┬────────────────┤
│ METRIC          │ STATUS / VISUALIZER                      │ VALUE          │
├─────────────────┼──────────────────────────────────────────┼────────────────┤
│ S3 Bucket State │ ${s3State.padEnd(40)} │ AES-256 Auth   │
│ CloudFront CDN  │ [████████████████████████████████████░░] │ Global Edge    │
│ Lambda Runtime  │ ${lambdaState.padEnd(40)} │ 25 ms Latency  │
│ API Gateway     │ ${apiGate.padEnd(40)} │ ${region.padEnd(14)} │
│ DynamoDB Table  │ ${dbState.padEnd(40)} │ On-Demand      │
│ AWS OpEx Cost   │ [░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░] │ ${opexCost.padEnd(14)} │
└─────────────────┴──────────────────────────────────────────┴────────────────┘
[LAST DEPLOY: ${data.metrics?.last_deploy || new Date().toISOString()}]`;
        } else {
          // Fallback في حالة غياب الـ URL
          await new Promise((r) => setTimeout(r, 600));
          responseContent = `
┌─────────────────────────────────────────────────────────────────────────────┐
│               LIVE AWS TELEMETRY (LOCAL EMULATOR MODE)                      │
├─────────────────┬──────────────────────────────────────────┬────────────────┤
│ METRIC          │ GAUGE / STATUS                           │ VALUE          │
├─────────────────┼──────────────────────────────────────────┼────────────────┤
│ S3 Bucket State │ Encrypted (AES-256 Origin Access)        │ HEALTHY        │
│ CloudFront Hit  │ [████████████████████████████████████░░] │ 98.6% Ratio    │
│ Lambda Latency  │ [████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░] │ 42 ms          │
│ DynamoDB Table  │ On-Demand Provisioned (0.00 OpEx)        │ ACTIVE         │
└─────────────────┴──────────────────────────────────────────┴────────────────┘
⚠️ API Gateway URL pending Terraform deployment in Stage 2.`;
        }
      } catch (err) {
        responseContent = `Failed to fetch telemetry from AWS API Gateway. Trace: ${err}`;
        responseType = 'error';
      }

      // مسح سطر الـ Loading وطباعة النتيجة الحقيقية
      setLogs((prev) => [
        ...prev.filter((log) => log.id !== loadingId),
        { id: (Date.now() + 2).toString(), type: responseType, content: responseContent }
      ]);
      return;
    }

    // الأوامر الثابتة الباقية
    switch (trimmed) {
      case 'help':
      case 'ls':
      case 'menu':
        responseContent = `
┌─────────────────────────────────────────────────────────────────────────────┐
│                      COMMAND MATRIX & AVAILABLE OPTIONS                     │
├──────────────┬──────────────────────────────────────────────────────────────┤
│ COMMAND      │ DESCRIPTION & OUTPUT FORMAT                                  │
├──────────────┼──────────────────────────────────────────────────────────────┤
│ help / ls    │ Display this interactive CLI command matrix.                 │
│ tree         │ Render full project & infrastructure directory tree.         │
│ metrics      │ Live ASCII telemetry fetch from AWS Lambda / CloudWatch.     │
│ aws-status   │ Query FinOps serverless health & zero-cost budget telemetry. │
│ stack        │ Display core technology stack breakdown.                     │
│ certs        │ Show validated credentials & professional badges.            │
│ github       │ Print direct GitHub profile link.                            │
│ linkedin     │ Print direct LinkedIn profile link.                          │
│ contact      │ View direct contact information.                             │
│ clear        │ Flush the terminal screen buffer.                            │
└──────────────┴──────────────────────────────────────────────────────────────┘`;
        break;

      case 'tree':
        responseContent = `
. (Aws-Serverless-Portfolio-Infra)
├── 📁 .github/workflows/
│   ├── 📄 frontend-ci-cd.yml
│   ├── 📄 terraform-ci-cd.yml
│   └── 📄 secops-scan.yml
├── 📁 terraform/
│   ├── 📁 modules/
│   │   ├── 📁 s3_cloudfront/
│   │   ├── 📁 serverless_backend/
│   │   └── 📁 security/
│   ├── 📄 main.tf
│   └── 📄 outputs.tf
├── 📁 backend-lambda/
│   └── 📁 contact_handler/
│       └── 📄 index.py
└── 📁 frontend/
    └── 📁 src/`;
        break;

      case 'stack':
        responseContent = `
• Infrastructure : Terraform, AWS (S3, CloudFront, Lambda, API Gateway, DynamoDB)
• DevSecOps      : GitHub Actions, Checkov, Trivy, SonarQube
• Systems & Net  : Red Hat Enterprise Linux (RHCSA), Cisco Routing/Switching (CCNA)
• Code           : Python (Boto3), TypeScript, Bash Shell`;
        break;

      case 'certs':
        responseContent = `
✔ AWS Certified Cloud Practitioner
✔ RHCSA (Red Hat Certified System Administrator)
✔ CCNA (Cisco Certified Network Associate)
⏳ AWS Certified Solutions Architect - Associate (In Progress)`;
        break;

      case 'github':
        responseContent = 'GitHub: https://github.com/MOHAMMED-MOSTAFA-ELSAEED';
        break;

      case 'linkedin':
        responseContent = 'LinkedIn: https://www.linkedin.com/in/mohammed-mostafa-elsaeed/';
        break;

      case 'contact':
        responseContent = 'Email: mohammed.mostafa.elsaeed@gmail.com | Cairo, Egypt';
        break;

      default:
        responseContent = `bash: command not found: ${cmd}. Type "help" or "ls" for options.`;
        responseType = 'error';
    }

    setLogs((prev) => [
      ...prev,
      { id: (Date.now() + 1).toString(), type: responseType, content: responseContent }
    ]);
  }, []);

  return { logs, executeCommand };
};