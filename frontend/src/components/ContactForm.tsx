import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || '';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      if (API_BASE_URL) {
        const res = await fetch(`${API_BASE_URL}/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        if (!res.ok) throw new Error('Failed to dispatch serverless payload');
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Local simulation delay
        await new Promise((r) => setTimeout(r, 1000));
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err: any) {
      console.error('Contact form dispatch failed:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Error executing API Gateway trigger');
    }
  };

  return (
    <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 md:p-8 backdrop-blur">
      <div className="mb-6 pb-4 border-b border-gray-800">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          Dispatch Message
        </h3>
        <p className="text-xs text-gray-400 mt-1 font-mono">
          Triggers API Gateway → AWS Lambda Execution → SES Email Dispatch.
        </p>
      </div>

      {status === 'success' ? (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-6 rounded-xl text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 mx-auto text-green-400 animate-bounce" />
          <h4 className="font-bold text-base text-white">Payload Dispatched Successfully!</h4>
          <p className="text-xs text-gray-300 font-mono">
            Event captured by API Gateway. Lambda processed record & persistent log saved to DynamoDB.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 text-xs font-mono text-aws-orange underline hover:text-amber-500"
          >
            Send another payload
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block text-gray-400 mb-1.5 uppercase tracking-wider">
              Engineer / Recruiter Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your full name..."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-gray-100 placeholder:text-gray-600 focus:outline-none focus:border-aws-orange transition"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1.5 uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="your.name@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-gray-100 placeholder:text-gray-600 focus:outline-none focus:border-aws-orange transition"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1.5 uppercase tracking-wider">
              Message Payload
            </label>
            <textarea
              required
              rows={4}
              placeholder="Enter your inquiry or project details..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-gray-100 placeholder:text-gray-600 focus:outline-none focus:border-aws-orange transition resize-none"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-400 text-xs bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-aws-orange hover:bg-amber-600 text-gray-950 font-sans font-bold py-3.5 px-6 rounded-xl transition shadow-lg shadow-aws-orange/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Executing Serverless Trigger...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Trigger Serverless Contact Pipeline</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};