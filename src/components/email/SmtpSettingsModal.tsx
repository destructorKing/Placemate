import React, { useState, useEffect } from 'react';
import { Mail, Settings, CheckCircle2, AlertCircle, RefreshCw, Send, ShieldCheck, ExternalLink, Zap, Key } from 'lucide-react';

interface SmtpSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SmtpSettingsModal: React.FC<SmtpSettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'config' | 'compose'>('config');

  // SMTP Settings State
  const [host, setHost] = useState('smtp.gmail.com');
  const [port, setPort] = useState('587');
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [fromEmail, setFromEmail] = useState('');
  const [fromName, setFromName] = useState('PlaceMate JSSATEB Portal');
  const [secure, setSecure] = useState(false);

  // Status & Feedback
  const [loading, setLoading] = useState(false);
  const [smtpStatus, setSmtpStatus] = useState<any>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string; details?: string } | null>(null);

  // Test Email Composer State
  const [testToEmail, setTestToEmail] = useState('');
  const [testSubject, setTestSubject] = useState('Test Placement Alert from PlaceMate JSSATEB');
  const [testRecipientName, setTestRecipientName] = useState('Student Candidate');
  const [testMessage, setTestMessage] = useState('Congratulations! You have been shortlisted for the Google SDE-1 Technical Interview Round 1.');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailResult, setEmailResult] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      fetchSmtpConfig();
    }
  }, [isOpen]);

  const fetchSmtpConfig = async () => {
    try {
      const res = await fetch('/api/notifications/smtp-config');
      if (res.ok) {
        const data = await res.json();
        setSmtpStatus(data);
        if (data.host) setHost(data.host);
        if (data.port) setPort(String(data.port));
        if (data.fromEmail) setFromEmail(data.fromEmail);
      }
    } catch (e) {
      console.error('Failed to fetch SMTP config', e);
    }
  };

  if (!isOpen) return null;

  const handleApplyPreset = (preset: string) => {
    setFeedback(null);
    if (preset === 'gmail') {
      setHost('smtp.gmail.com');
      setPort('587');
      setSecure(false);
    } else if (preset === 'outlook') {
      setHost('smtp-mail.outlook.com');
      setPort('587');
      setSecure(false);
    } else if (preset === 'sendgrid') {
      setHost('smtp.sendgrid.net');
      setPort('587');
      setUser('apikey');
      setSecure(false);
    }
  };

  const handleSaveAndTestSmtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/notifications/smtp-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          host,
          port: parseInt(port, 10),
          user,
          pass,
          fromEmail: fromEmail || user,
          fromName,
          secure
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setFeedback({
          type: 'success',
          message: data.message
        });
        fetchSmtpConfig();
      } else {
        setFeedback({
          type: 'error',
          message: data.error || 'Failed to verify SMTP credentials.',
          details: data.details
        });
      }
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err.message || 'Network error while connecting to server.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateEthereal = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/notifications/ethereal-setup', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedback({
          type: 'success',
          message: `Ethereal Demo Account Created! User: ${data.account?.user}. All sent emails will produce web preview links.`
        });
        fetchSmtpConfig();
      } else {
        setFeedback({
          type: 'error',
          message: data.error || 'Failed to generate Ethereal test SMTP account.'
        });
      }
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err.message || 'Error creating test SMTP account.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSendTestEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testToEmail || !testSubject) return;
    setSendingEmail(true);
    setEmailResult(null);

    try {
      const res = await fetch('/api/notifications/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toEmail: testToEmail,
          subject: testSubject,
          recipientName: testRecipientName,
          textContent: testMessage
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setEmailResult({
          success: true,
          message: data.message,
          messageId: data.messageId,
          previewUrl: data.previewUrl
        });
      } else {
        setEmailResult({
          success: false,
          error: data.error || 'Failed to deliver email.'
        });
      }
    } catch (err: any) {
      setEmailResult({
        success: false,
        error: err.message || 'Failed connecting to server.'
      });
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#121215] border border-[#27272a] rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#18181b] border-b border-[#27272a] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-[#3f6212]/30 border border-[#65a30d]/50 text-[#bef264]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#fafafa]">Real Email & SMTP Server Settings</h2>
              <p className="text-xs text-[#a1a1aa] font-mono">Configure Nodemailer SMTP to dispatch actual emails to candidate students</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#a1a1aa] hover:text-[#fafafa] font-bold text-sm p-1 hover:bg-[#27272a] rounded-lg"
          >
            ✕
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-[#27272a] bg-[#09090b] text-xs font-mono">
          <button
            onClick={() => setActiveTab('config')}
            className={`flex-1 py-3 px-4 flex items-center justify-center space-x-2 border-b-2 transition-all ${
              activeTab === 'config'
                ? 'border-[#bef264] text-[#bef264] font-bold bg-[#18181b]'
                : 'border-transparent text-[#a1a1aa] hover:text-[#fafafa]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>1. SMTP Configuration</span>
            {smtpStatus?.configured && (
              <span className="w-2 h-2 rounded-full bg-[#10b981]" title="Configured" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('compose')}
            className={`flex-1 py-3 px-4 flex items-center justify-center space-x-2 border-b-2 transition-all ${
              activeTab === 'compose'
                ? 'border-[#bef264] text-[#bef264] font-bold bg-[#18181b]'
                : 'border-transparent text-[#a1a1aa] hover:text-[#fafafa]'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>2. Send Direct Email Test</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 font-sans text-xs">
          {activeTab === 'config' && (
            <div className="space-y-5">
              {/* Active Status Badge */}
              <div className="p-3.5 bg-[#09090b] rounded-xl border border-[#27272a] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${smtpStatus?.configured ? 'bg-[#10b981] animate-pulse' : 'bg-amber-500'}`} />
                  <div>
                    <span className="font-bold text-[#fafafa] block">
                      Status: {smtpStatus?.configured ? 'SMTP Service Active & Configured' : 'SMTP Not Configured (Simulated Mode)'}
                    </span>
                    <span className="text-[11px] text-[#a1a1aa] font-mono">
                      {smtpStatus?.configured 
                        ? `Host: ${smtpStatus.host}:${smtpStatus.port} • From: ${smtpStatus.fromEmail}`
                        : 'Simulated email tasks are queued to log state. Connect your SMTP below to send real emails.'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateEthereal}
                  disabled={loading}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#3f6212]/30 hover:bg-[#3f6212]/60 text-[#bef264] border border-[#65a30d]/50 rounded-lg font-mono text-[11px] font-bold transition-all"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Free 1-Click Test SMTP</span>
                </button>
              </div>

              {/* Feedback Banner */}
              {feedback && (
                <div className={`p-3.5 rounded-xl border flex items-start space-x-2 font-mono ${
                  feedback.type === 'success' 
                    ? 'bg-[#3f6212]/20 border-[#65a30d] text-[#bef264]' 
                    : 'bg-red-950/40 border-red-800 text-red-300'
                }`}>
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold">{feedback.message}</span>
                    {feedback.details && <p className="text-[10px] mt-1 text-red-400 opacity-80">{feedback.details}</p>}
                  </div>
                </div>
              )}

              {/* Presets */}
              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-2">Quick Server Presets</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('gmail')}
                    className="p-2.5 bg-[#09090b] hover:bg-[#18181b] border border-[#27272a] hover:border-[#65a30d] rounded-xl text-left font-mono transition-all"
                  >
                    <span className="font-bold text-[#fafafa] block">Gmail SMTP</span>
                    <span className="text-[10px] text-[#71717a]">smtp.gmail.com:587</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('outlook')}
                    className="p-2.5 bg-[#09090b] hover:bg-[#18181b] border border-[#27272a] hover:border-[#65a30d] rounded-xl text-left font-mono transition-all"
                  >
                    <span className="font-bold text-[#fafafa] block">Outlook / Office 365</span>
                    <span className="text-[10px] text-[#71717a]">smtp-mail.outlook.com</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('sendgrid')}
                    className="p-2.5 bg-[#09090b] hover:bg-[#18181b] border border-[#27272a] hover:border-[#65a30d] rounded-xl text-left font-mono transition-all"
                  >
                    <span className="font-bold text-[#fafafa] block">SendGrid</span>
                    <span className="text-[10px] text-[#71717a]">smtp.sendgrid.net</span>
                  </button>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveAndTestSmtp} className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">SMTP Host Server</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. smtp.gmail.com"
                      value={host}
                      onChange={(e) => setHost(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Port</label>
                    <input
                      type="text"
                      required
                      placeholder="587 or 465"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">SMTP Username / Email</label>
                    <input
                      type="email"
                      required
                      placeholder="your-email@gmail.com"
                      value={user}
                      onChange={(e) => setUser(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1 flex items-center justify-between">
                      <span>Password / App Password</span>
                      <span className="text-[#65a30d] font-normal lowercase">(Google App Password)</span>
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        required
                        placeholder="•••• •••• •••• ••••"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono pr-8"
                      />
                      <Key className="w-3.5 h-3.5 text-[#a1a1aa] absolute right-2.5 top-2.5" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Sender From Email</label>
                    <input
                      type="email"
                      placeholder="no-reply@placemate.jssateb.ac.in"
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Sender Display Name</label>
                    <input
                      type="text"
                      placeholder="PlaceMate JSSATEB Portal"
                      value={fromName}
                      onChange={(e) => setFromName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                    />
                  </div>
                </div>

                {/* Gmail App Password Tip */}
                <div className="p-3 bg-[#09090b] border border-[#27272a] rounded-xl text-[11px] text-[#a1a1aa] space-y-1">
                  <span className="font-bold text-[#fafafa] block">💡 Using Gmail?</span>
                  <p>
                    Enable 2-Step Verification in Google Account, go to <strong className="text-[#bef264]">Security ➔ App Passwords</strong>, generate a 16-character App Password, and paste it above!
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-end space-x-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center space-x-2 px-5 py-2.5 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold rounded-xl text-xs transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-[#3f6212]/20"
                  >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" /> : <ShieldCheck className="w-4 h-4 text-zinc-950" />}
                    <span>{loading ? 'Verifying Connection...' : 'Test & Save SMTP Server'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'compose' && (
            <div className="space-y-4">
              <div className="p-3 bg-[#09090b] rounded-xl border border-[#27272a] text-[#a1a1aa] text-[11px]">
                Send a real test email directly to your personal inbox (e.g. <span className="text-[#bef264] font-mono">your.email@gmail.com</span>) to verify real-time delivery formatting.
              </div>

              {emailResult && (
                <div className={`p-3.5 rounded-xl border font-mono ${
                  emailResult.success 
                    ? 'bg-[#3f6212]/20 border-[#65a30d] text-[#bef264]' 
                    : 'bg-red-950/40 border-red-800 text-red-300'
                }`}>
                  <div className="flex items-center space-x-2">
                    {emailResult.success ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                    <span className="font-bold">{emailResult.message || emailResult.error}</span>
                  </div>

                  {emailResult.previewUrl && (
                    <div className="mt-2 pt-2 border-t border-[#65a30d]/30 flex items-center justify-between">
                      <span className="text-[11px] text-[#fafafa]">Ethereal Web Preview:</span>
                      <a
                        href={emailResult.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#bef264] hover:underline flex items-center space-x-1 text-[11px]"
                      >
                        <span>View Sent Email HTML</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSendTestEmail} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Target Candidate Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. user@gmail.com"
                      value={testToEmail}
                      onChange={(e) => setTestToEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Recipient Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={testRecipientName}
                      onChange={(e) => setTestRecipientName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Email Subject Line</label>
                  <input
                    type="text"
                    required
                    value={testSubject}
                    onChange={(e) => setTestSubject(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>

                <div>
                  <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">Message Body</label>
                  <textarea
                    rows={4}
                    required
                    value={testMessage}
                    onChange={(e) => setTestMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 pt-2">
                  <button
                    type="submit"
                    disabled={sendingEmail}
                    className="flex items-center space-x-2 px-5 py-2.5 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold rounded-xl text-xs transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-[#3f6212]/20"
                  >
                    {sendingEmail ? <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" /> : <Send className="w-4 h-4 text-zinc-950" />}
                    <span>{sendingEmail ? 'Dispatching Real Email...' : 'Send Real Email Now'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
