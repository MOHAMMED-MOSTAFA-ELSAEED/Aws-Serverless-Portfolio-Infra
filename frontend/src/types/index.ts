export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  metrics: string;
}

export interface TerminalLog {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}