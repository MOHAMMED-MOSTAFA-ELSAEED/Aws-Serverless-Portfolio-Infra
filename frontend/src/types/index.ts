export type LogType = 'input' | 'output' | 'system' | 'error';

export interface TerminalLog {
  id: string;
  type: LogType;
  content: string;
}

export interface TelemetryMetrics {
  uptime: string;
  active_nodes: string;
  last_deploy: string;
}

export interface TelemetryServices {
  s3_frontend: string;
  cloudfront_cdn: string;
  api_gateway: string;
  lambda_compute: string;
  dynamodb: string;
}

export interface TelemetryResponse {
  status: string;
  monthly_opex: string;
  region: string;
  provider: string;
  services: TelemetryServices;
  metrics: TelemetryMetrics;
}